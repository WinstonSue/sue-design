import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const APP_ROOT = path.resolve(__dirname, '..')
const UPSTREAM = path.join(APP_ROOT, '.cache/ant-design-6.5.2')
const PAGES = path.join(APP_ROOT, 'src/pages')

const ONLY = process.env.SYNC_ONLY?.split(',').map(s => s.trim()).filter(Boolean)

function transformMarkdown(content: string): string {
  let out = content
  out = out.replace(/^cover:.*\n/gm, '')
  out = out.replace(/^coverDark:.*\n/gm, '')
  out = out.replace(/^designUrl:.*\n/gm, '')
  out = out.replace(/^demo:\s*\n(?:\s+.+\n)*/gm, '')
  out = out.replace(/<code-group>/g, '<demo-group>')
  out = out.replace(/<\/code-group>/g, '</demo-group>')
  out = out.replace(/<code\s+/gi, '<demo ')
  out = out.replace(/<\/code>/gi, '</demo>')
  out = out.replace(/<!--\s*prettier-ignore\s*-->/g, '')
  out = out.replace(/\bAnt Design\b/g, 'Yuce Design')
  out = out.replace(/\bant-design\b/g, 'yuce-design')
  out = out.replace(/from ['"]antd['"]/g, 'from \'@sue/design-web-react\'')
  out = out.replace(/from ['"]antd\/([^'"]+)['"]/g, 'from \'@sue/design-web-react/$1\'')
  return out
}

function transformDemo(content: string): string {
  return content
    .replace(/from ['"]antd['"]/g, 'from \'@sue/design-web-react\'')
    .replace(/from ['"]antd\/([^'"]+)['"]/g, 'from \'@sue/design-web-react/$1\'')
    .replace(/from ['"]@sue\/design-web-react\/es\/([^'"]+)['"]/g, 'from \'@sue/design-web-react/$1\'')
}

async function copyFile(src: string, dest: string, transform?: (s: string) => string) {
  await fs.mkdir(path.dirname(dest), { recursive: true })
  const raw = await fs.readFile(src, 'utf8')
  await fs.writeFile(dest, transform ? transform(raw) : raw)
}

async function syncComponent(name: string) {
  const srcDir = path.join(UPSTREAM, 'components', name)
  const destDir = path.join(PAGES, 'components', name)
  const stat = await fs.stat(srcDir).catch(() => null)
  if (!stat?.isDirectory())
    return

  for (const locale of ['index.zh-CN.md', 'index.en-US.md'] as const) {
    const src = path.join(srcDir, locale)
    try {
      await copyFile(src, path.join(destDir, locale), transformMarkdown)
    }
    catch {
      // missing locale file
    }
  }

  const demoSrc = path.join(srcDir, 'demo')
  try {
    const demos = await fs.readdir(demoSrc)
    for (const file of demos) {
      if (!/\.(tsx|ts|jsx|js)$/.test(file))
        continue
      // Skip private demos except Semantic DOM (_semantic*)
      if (file.startsWith('_') && !file.startsWith('_semantic'))
        continue
      await copyFile(
        path.join(demoSrc, file),
        path.join(destDir, 'demo', file),
        (raw) => {
          let out = transformDemo(raw)
          if (file.startsWith('_semantic')) {
            out = out
              .replace(
                /from ['"][^'"]*SemanticPreview['"]/g,
                'from \'@/components/SemanticPreview\'',
              )
              .replace(
                /from ['"][^'"]*useLocale['"]/g,
                'from \'@/hooks/useLocale\'',
              )
          }
          return out
        },
      )
    }
  }
  catch {
    // no demo dir
  }
}

async function syncGuide() {
  const guideRoots = [
    { src: 'docs/react', dest: 'guide/react' },
    { src: 'docs/spec', dest: 'guide/spec' },
  ] as const

  async function walk(srcRoot: string, destRoot: string, rel = '') {
    const abs = path.join(UPSTREAM, srcRoot, rel)
    let entries: string[]
    try {
      entries = await fs.readdir(abs)
    }
    catch {
      return
    }
    for (const entry of entries) {
      const s = path.join(abs, entry)
      const st = await fs.stat(s)
      if (st.isDirectory()) {
        await walk(srcRoot, destRoot, path.join(rel, entry))
      }
      else if (entry.endsWith('.md')) {
        // Skip version migration guides — this project starts fresh, no upgrade docs.
        if (/^migration-v\d+/.test(entry) || entry.startsWith('migration-'))
          continue
        const dest = path.join(PAGES, destRoot, rel, entry)
        await copyFile(s, dest, transformMarkdown)
      }
    }
  }

  for (const { src, dest } of guideRoots)
    await walk(src, dest)
}

async function main() {
  try {
    await fs.access(UPSTREAM)
  }
  catch {
    console.error(`Upstream not found at ${UPSTREAM}. Run: pnpm docs:fetch`)
    process.exit(1)
  }

  const componentsRoot = path.join(UPSTREAM, 'components')
  const names = await fs.readdir(componentsRoot)
  const filtered = ONLY?.length
    ? names.filter(n => ONLY.includes(n))
    : names

  console.log(`Syncing ${filtered.length} component(s) from upstream…`)
  for (const name of filtered) {
    if (name.startsWith('_') || name.startsWith('.'))
      continue
    await syncComponent(name)
  }

  if (!ONLY?.length) {
    console.log('Syncing guide markdown…')
    await syncGuide()
  }

  console.log('Done.')
  await import('node:child_process').then(({ execSync }) => {
    execSync('pnpm exec tsx scripts/generate-menu.ts', { cwd: APP_ROOT, stdio: 'inherit' })
  })
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
