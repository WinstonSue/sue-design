import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('dist/node_modules')
if (!fs.existsSync(root)) {
  console.log('no inlined node_modules')
  process.exit(0)
}

function originalDir(file) {
  const source = fs.readFileSync(file, 'utf8')
  const match = source.match(/#region\s+(\S+)/)
  if (!match) return null
  const original = path.resolve(match[1])
  return fs.existsSync(original) ? path.dirname(original) : null
}

function materializeMissing(file, base = originalDir(file)) {
  if (!base || !fs.existsSync(file)) return
  const source = fs.readFileSync(file, 'utf8')
  for (const match of source.matchAll(/(?:from\s+|import\s*\(\s*)['"](\.[^'"]+)['"]/g)) {
    const spec = match[1].replace(/\.js$/, '')
    const asFile = path.resolve(path.dirname(file), `${spec}.js`)
    const asIndex = path.resolve(path.dirname(file), spec, 'index.js')
    if (fs.existsSync(asFile) || fs.existsSync(asIndex)) continue
    const candidates = [
      path.join(base, `${spec}.js`),
      path.join(base, spec, 'index.js'),
    ]
    const found = candidates.find((candidate) => fs.existsSync(candidate))
    if (!found) continue
    const target = found.endsWith(`${path.sep}index.js`)
      ? path.join(path.dirname(file), spec, 'index.js')
      : path.join(path.dirname(file), `${spec}.js`)
    fs.mkdirSync(path.dirname(target), { recursive: true })
    fs.copyFileSync(found, target)
    materializeMissing(target, path.dirname(found))
  }
}

function rewriteSpecifier(file, spec) {
  if (spec.startsWith('dayjs/plugin/') && !spec.endsWith('.js')) return `${spec}.js`
  if (!spec.startsWith('.') || /\.(js|json|css|node)$/.test(spec)) return spec
  const base = path.resolve(path.dirname(file), spec)
  if (fs.existsSync(`${base}.js`)) return `${spec}.js`
  if (fs.existsSync(path.join(base, 'index.js'))) return `${spec}/index.js`
  return spec
}

function rewriteFile(file) {
  const source = fs.readFileSync(file, 'utf8')
  const next = source.replace(
    /(from\s+|import\s*\(\s*)(['"])([^'"]+)\2/g,
    (match, prefix, quote, spec) => `${prefix}${quote}${rewriteSpecifier(file, spec)}${quote}`,
  )
  if (next !== source) fs.writeFileSync(file, next)
}

function walk(dir, visit) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, visit)
    else if (entry.name.endsWith('.js')) visit(full)
  }
}

walk(root, materializeMissing)
walk(root, rewriteFile)
console.log('rewrote inlined ESM specifiers')
