import fs from 'node:fs'
import path from 'node:path'

const packageRoot = path.resolve(import.meta.dirname, '..')
const distRoot = path.join(packageRoot, 'dist')
const vendors = [
  {
    name: '@rc-component/picker',
    source: path.join(packageRoot, 'node_modules/@rc-component/picker/es'),
    dest: path.join(distRoot, 'vendor/rc-picker'),
  },
  {
    name: '@rc-component/pagination',
    source: path.join(packageRoot, 'node_modules/@rc-component/pagination/es'),
    dest: path.join(distRoot, 'vendor/rc-pagination'),
  },
]

function copyJavaScript(source, dest) {
  fs.rmSync(dest, { recursive: true, force: true })
  fs.cpSync(source, dest, {
    recursive: true,
    filter(src) {
      const stat = fs.statSync(src)
      return stat.isDirectory() || src.endsWith('.js')
    },
  })
}

function toPosixRelative(fromFile, toFile) {
  let rel = path.relative(path.dirname(fromFile), toFile).split(path.sep).join('/')
  if (!rel.startsWith('.')) rel = `./${rel}`
  return rel
}

function packageSpecifier(spec) {
  const at = spec.indexOf('@rc-component/')
  if (at === -1) return null
  let bare = spec.slice(at).replace(/\.js$/, '')
  const vendor = vendors.find((item) => bare === item.name || bare.startsWith(`${item.name}/`))
  if (!vendor) return null
  bare = bare.replace('/es/', '/').replace(/\/es$/, '')
  if (bare === `${vendor.name}/index`) bare = vendor.name
  return { vendor, bare }
}

function vendorTarget(spec) {
  const parsed = packageSpecifier(spec)
  if (!parsed) return null
  const { vendor, bare } = parsed
  const sub = bare === vendor.name ? '' : bare.slice(vendor.name.length + 1)
  if (!sub) return path.join(vendor.dest, 'index.js')
  const asFile = path.join(vendor.dest, `${sub}.js`)
  if (fs.existsSync(asFile)) return asFile
  const asIndex = path.join(vendor.dest, sub, 'index.js')
  if (fs.existsSync(asIndex)) return asIndex
  throw new Error(`No vendored file for ${spec}`)
}

function rewriteSpecifier(file, spec) {
  if (spec.startsWith('dayjs/plugin/') && !spec.endsWith('.js')) return `${spec}.js`
  const target = vendorTarget(spec)
  if (target) return toPosixRelative(file, target)
  if (!spec.startsWith('.') || /\.(js|mjs|cjs|json|css|node)$/.test(spec)) return spec
  const base = path.resolve(path.dirname(file), spec)
  if (fs.existsSync(`${base}.js`)) return `${spec}.js`
  if (fs.existsSync(path.join(base, 'index.js'))) return `${spec}/index.js`
  return spec
}

function unwrapDefaultImports(source) {
  return source.replace(
    /^import\s+([A-Za-z_$][\w$]*)\s*(,[\s\S]*?)?\s*from\s*(['"][^'"]+['"])\s*;?/gm,
    (match, local, named, from) => {
      if (local.endsWith('$ns')) return match
      const ns = `${local}$ns`
      return `import ${ns}${named ?? ''} from ${from};\nconst ${local} = ${ns} && ${ns}.__esModule && ${ns}.default ? ${ns}.default : ${ns};`
    },
  )
}

function rewriteSyntheticDefaults(source) {
  return source.replace(
    /import\s*\{([^}]+)\}\s*from\s*(['"][^'"]+['"])/g,
    (match, names, fromQuoted) => {
      const spec = fromQuoted.slice(1, -1)
      if (!spec.includes('/vendor/rc-')) return match
      const kept = []
      const defaults = []
      for (const part of names.split(',').map((item) => item.trim()).filter(Boolean)) {
        const alias = part.match(/^([A-Za-z0-9_$]+)\s+as\s+([A-Za-z0-9_$]+)$/)
        if (alias && alias[1].endsWith('_default')) defaults.push(`import ${alias[2]} from ${fromQuoted}`)
        else kept.push(part)
      }
      if (!defaults.length) return match
      const named = kept.length ? `import { ${kept.join(', ')} } from ${fromQuoted};\n` : ''
      return `${named}${defaults.join(';\n')}`
    },
  )
}

function rewriteFile(file) {
  const source = fs.readFileSync(file, 'utf8')
  const rewritten = rewriteSyntheticDefaults(source.replace(
    /(import\s*\(\s*|from\s+|import\s+)(['"])([^'"]+)\2/g,
    (match, prefix, quote, spec) => `${prefix}${quote}${rewriteSpecifier(file, spec)}${quote}`,
  ))
  const next = unwrapDefaultImports(rewritten)
  if (next !== source) fs.writeFileSync(file, next)
}

function walk(dir, visit) {
  if (!fs.existsSync(dir)) return
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, visit)
    else if (entry.name.endsWith('.js')) visit(full)
  }
}

function assertExplicitImports(file) {
  const source = fs.readFileSync(file, 'utf8')
  if (source.includes('dist/node_modules') || source.includes('node_modules/.pnpm')) {
    throw new Error(`Inlined node_modules path remains in ${path.relative(packageRoot, file)}`)
  }
  for (const match of source.matchAll(/(?:import\s*\(\s*|from\s+|import\s+)(['"])([^'"]+)\1/g)) {
    const spec = match[2]
    if (spec.startsWith('@rc-component/picker') || spec.startsWith('@rc-component/pagination')) {
      throw new Error(`Bare ${spec} remains in ${path.relative(packageRoot, file)}`)
    }
    if (!spec.startsWith('.')) continue
    if (!/\.(js|mjs|cjs|json|css|node)$/.test(spec)) {
      throw new Error(`Extensionless import ${spec} in ${path.relative(packageRoot, file)}`)
    }
    const resolved = path.resolve(path.dirname(file), spec)
    if (!fs.existsSync(resolved) || fs.statSync(resolved).isDirectory()) {
      throw new Error(`Import ${spec} does not name a file in ${path.relative(packageRoot, file)}`)
    }
  }
}

fs.rmSync(path.join(distRoot, 'node_modules'), { recursive: true, force: true })
for (const vendor of vendors) {
  if (!fs.existsSync(vendor.source)) {
    throw new Error(`Missing ${vendor.name} sources at ${vendor.source}`)
  }
  copyJavaScript(vendor.source, vendor.dest)
}

walk(distRoot, rewriteFile)
walk(distRoot, assertExplicitImports)
console.log('vendored picker and pagination for native ESM')

// Ship the license and provenance of the maintained local table core.
for (const name of ['LICENSE.md', 'README.md']) {
  fs.copyFileSync(path.join(packageRoot, 'components/table/core', name), path.join(distRoot, 'table/core', name))
}
