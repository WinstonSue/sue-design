/**
 * Validate docs-react pages: route pairs, demo src existence, forbidden barrel imports.
 * Usage: tsx scripts/validate-docs-pages.ts [--strict] [--render]
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const COMPONENTS = path.join(ROOT, 'src/pages/components')
const BARREL = path.resolve(ROOT, '../../packages/design-web-react/components/index.ts')

/** Not barrel-exported from design-web-react (align with Vue public API). */
const FORBIDDEN = new Set(['Typography', 'Grid', 'List', 'Result', 'Steps'])

const strict = process.argv.includes('--strict')
const doRender = process.argv.includes('--render')

async function collectBarrelExports(): Promise<Set<string>> {
  const src = await fs.readFile(BARREL, 'utf8')
  const names = new Set<string>()
  for (const m of src.matchAll(/export\s+(?:const|function|class|type|interface)\s+(\w+)/g))
    names.add(m[1])
  for (const m of src.matchAll(/export\s+(?:type\s+)?\{([^}]+)\}/g)) {
    for (const part of m[1].split(',')) {
      const t = part.trim().replace(/^type\s+/, '')
      if (!t)
        continue
      const as = t.match(/(\w+)\s+as\s+(\w+)/)
      names.add(as ? as[2] : t.split(/\s+/)[0])
    }
  }
  for (const m of src.matchAll(/default as (\w+)/g))
    names.add(m[1])
  return names
}

function parseDemoSrcs(md: string): string[] {
  const srcs: string[] = []
  const re = /<demo\b[^>]*\bsrc=(["'])(.*?)\1/gi
  let m: RegExpExecArray | null
  while ((m = re.exec(md)) !== null)
    srcs.push(m[2])
  return srcs
}

function resolveDemoPath(mdFile: string, src: string): string {
  if (src.startsWith('/components/'))
    return path.join(COMPONENTS, src.replace(/^\/components\//, ''))
  if (src.startsWith('/src/pages/components/'))
    return path.join(ROOT, src.replace(/^\//, ''))
  return path.resolve(path.dirname(mdFile), src)
}

function parseNamedImports(code: string): string[] {
  const names: string[] = []
  const re = /import\s+(?:type\s+)?\{([^}]+)\}\s+from\s+['"]@w-sue\/design-web-react['"]/g
  let m: RegExpExecArray | null
  while ((m = re.exec(code)) !== null) {
    for (const part of m[1].split(',')) {
      const t = part.trim()
      if (!t || t.startsWith('type '))
        continue
      const name = t.replace(/\s+as\s+\w+$/, '').trim()
      if (name)
        names.push(name)
    }
  }
  return names
}

interface Issue {
  kind: string
  file: string
  detail: string
}

async function main() {
  const issues: Issue[] = []
  const exports = await collectBarrelExports()
  const dirs = (await fs.readdir(COMPONENTS)).filter(d => !d.startsWith('.'))

  for (const dir of dirs) {
    const en = path.join(COMPONENTS, dir, 'index.en-US.md')
    const zh = path.join(COMPONENTS, dir, 'index.zh-CN.md')
    let hasEn = false
    try {
      await fs.access(en)
      hasEn = true
    }
    catch { /* skip */ }
    if (hasEn) {
      try {
        await fs.access(zh)
      }
      catch {
        issues.push({ kind: 'missing-zh', file: en, detail: 'missing index.zh-CN.md' })
      }
    }

    for (const locale of ['index.en-US.md', 'index.zh-CN.md'] as const) {
      const mdPath = path.join(COMPONENTS, dir, locale)
      let md: string
      try {
        md = await fs.readFile(mdPath, 'utf8')
      }
      catch {
        continue
      }
      for (const src of parseDemoSrcs(md)) {
        const resolved = resolveDemoPath(mdPath, src)
        const candidates = [resolved]
        if (!/\.(tsx|ts)$/.test(resolved)) {
          candidates.push(`${resolved}.tsx`, `${resolved}.ts`)
        }
        let ok = false
        for (const c of candidates) {
          try {
            await fs.access(c)
            ok = true
            break
          }
          catch { /* next */ }
        }
        if (!ok) {
          issues.push({
            kind: 'missing-demo',
            file: mdPath,
            detail: `demo not found: ${src}`,
          })
        }
      }
    }

    const demoDir = path.join(COMPONENTS, dir, 'demo')
    let demoFiles: string[] = []
    try {
      demoFiles = (await fs.readdir(demoDir)).filter(f => /\.(tsx|ts)$/.test(f))
    }
    catch {
      continue
    }
    for (const f of demoFiles) {
      const file = path.join(demoDir, f)
      const code = await fs.readFile(file, 'utf8')
      for (const name of parseNamedImports(code)) {
        if (FORBIDDEN.has(name)) {
          issues.push({
            kind: 'forbidden-import',
            file,
            detail: `imports forbidden symbol: ${name}`,
          })
        }
        else if (!exports.has(name) && !name.endsWith('Props') && name[0] === name[0]?.toUpperCase()) {
          // Heuristic: PascalCase value imports should exist on barrel
          if (!['ReactNode', 'CSSProperties', 'ReactElement'].includes(name)) {
            issues.push({
              kind: 'missing-export',
              file,
              detail: `named import not on barrel: ${name}`,
            })
          }
        }
      }
    }
  }

  if (doRender) {
    const { createMarkdown, loadBaseMd } = await import('../../docs-vue/plugins/markdown/markdown')
    const { demoPlugin } = await import('../../docs-vue/plugins/markdown/plugins/demo')
    const pagesRoot = path.join(ROOT, 'src/pages')
    const md = createMarkdown()({
      root: pagesRoot,
      config(m) {
        loadBaseMd(m)
        m.use(demoPlugin, { root: pagesRoot })
      },
    })
    for (const dir of dirs) {
      for (const locale of ['index.en-US.md', 'index.zh-CN.md'] as const) {
        const mdPath = path.join(COMPONENTS, dir, locale)
        let code: string
        try {
          code = await fs.readFile(mdPath, 'utf8')
        }
        catch {
          continue
        }
        try {
          await md.renderAsync(code, { id: mdPath })
        }
        catch (e) {
          issues.push({
            kind: 'render-error',
            file: mdPath,
            detail: e instanceof Error ? e.message : String(e),
          })
        }
      }
    }
  }

  const byKind = new Map<string, Issue[]>()
  for (const i of issues) {
    const list = byKind.get(i.kind) ?? []
    list.push(i)
    byKind.set(i.kind, list)
  }

  for (const [kind, list] of byKind) {
    console.log(`\n[${kind}] ${list.length}`)
    for (const i of list.slice(0, 80))
      console.log(`  ${path.relative(ROOT, i.file)}: ${i.detail}`)
    if (list.length > 80)
      console.log(`  ... and ${list.length - 80} more`)
  }

  const fatalKinds = new Set(['forbidden-import', 'missing-zh', 'missing-demo', 'render-error'])
  const fatal = issues.filter(i => fatalKinds.has(i.kind))

  console.log(`\nTotal issues: ${issues.length} (fatal: ${fatal.length})`)
  if (strict && fatal.length > 0)
    process.exit(1)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
