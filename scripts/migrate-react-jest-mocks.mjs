import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('packages/design-web-react')
const skip = new Set([
  path.normalize('components/__tests__/node.test.tsx'),
  path.normalize('components/__tests__/index.test.ts'),
  path.normalize('components/__tests__/17.test.ts'),
])

function walk(dir, acc = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue
      walk(full, acc)
    } else if (/\.(test|spec)\.(ts|tsx)$/.test(entry.name)) {
      acc.push(full)
    }
  }
  return acc
}

function findCallEnd(source, openParen) {
  let depth = 0
  let quote = null
  let escape = false
  for (let i = openParen; i < source.length; i += 1) {
    const char = source[i]
    if (quote) {
      if (escape) {
        escape = false
      } else if (char === '\\') {
        escape = true
      } else if (char === quote) {
        quote = null
      }
      continue
    }
    if (char === '"' || char === "'" || char === '`') {
      quote = char
      continue
    }
    if (char === '(') depth += 1
    if (char === ')') {
      depth -= 1
      if (depth === 0) return i
    }
  }
  throw new Error('Unbalanced mock call')
}

function asyncify(call) {
  if (!call.includes('await vi.importActual')) return call
  if (/async\s*\(/.test(call)) return call
  return call.replace(/\(\)\s*=>/, 'async () =>')
}

function rewriteMocks(source) {
  const needles = ['vi.mock(', 'vi.doMock(']
  let result = ''
  let index = 0
  while (index < source.length) {
    let next = -1
    let needle = ''
    for (const item of needles) {
      const found = source.indexOf(item, index)
      if (found !== -1 && (next === -1 || found < next)) {
        next = found
        needle = item
      }
    }
    if (next === -1) {
      result += source.slice(index)
      break
    }
    result += source.slice(index, next)
    const open = next + needle.length - 1
    const end = findCallEnd(source, open)
    result += asyncify(source.slice(next, end + 1))
    index = end + 1
  }
  return result
}

function transform(source) {
  if (!/\bjest\.(mock|doMock|unmock|dontMock|requireActual|resetModules)\b/.test(source)) {
    return source
  }
  let out = source
  out = out.replace(/\bjest\.mock\(/g, 'vi.mock(')
  out = out.replace(/\bjest\.doMock\(/g, 'vi.doMock(')
  out = out.replace(/\bjest\.unmock\(/g, 'vi.unmock(')
  out = out.replace(/\bjest\.dontMock\(/g, 'vi.unmock(')
  out = out.replace(/\bjest\.requireActual\(/g, 'await vi.importActual(')
  out = out.replace(/\bjest\.resetModules\(/g, 'vi.resetModules(')
  out = rewriteMocks(out)
  return out
}

let changed = 0
for (const file of walk(root)) {
  const rel = path.relative(root, file)
  if (skip.has(rel)) continue
  const source = fs.readFileSync(file, 'utf8')
  const next = transform(source)
  if (next !== source) {
    fs.writeFileSync(file, next)
    changed += 1
  }
}
console.log(`migrated ${changed} files`)
