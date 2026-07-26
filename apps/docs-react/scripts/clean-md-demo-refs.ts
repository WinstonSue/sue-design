/**
 * Remove <demo> tags in component md whose src file does not exist.
 * Usage: tsx scripts/clean-md-demo-refs.ts [--apply]
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const COMPONENTS = path.resolve(__dirname, '../src/pages/components')
const apply = process.argv.includes('--apply')

async function exists(p: string) {
  try {
    await fs.access(p)
    return true
  }
  catch {
    return false
  }
}

async function cleanFile(file: string) {
  const md = await fs.readFile(file, 'utf8')
  const dir = path.dirname(file)
  let changed = false
  const next = md.replace(/^[ \t]*<demo\b[^>]*\/>[ \t]*\n?|^[ \t]*<demo\b[^>]*>[\s\S]*?<\/demo>[ \t]*\n?/gm, (block) => {
    const src = block.match(/\bsrc=(["'])(.*?)\1/)?.[2]
    if (!src)
      return block
    const resolved = src.startsWith('./')
      ? path.resolve(dir, src)
      : path.resolve(dir, src)
    // sync is sync-ish; use existsSync via access in async path — checked outside
    return block
  })

  // line-based for reliability
  const lines = md.split('\n')
  const out: string[] = []
  let i = 0
  while (i < lines.length) {
    const line = lines[i]
    const open = line.match(/<demo\b[^>]*\bsrc=(["'])(.*?)\1[^>]*>/)
    if (open) {
      const src = open[2]
      const resolved = path.resolve(dir, src)
      const ok = await exists(resolved)
      const selfClosing = /\/\s*>/.test(line) || line.includes('</demo>')
      if (!ok) {
        changed = true
        console.log(`DROP ${path.relative(COMPONENTS, file)} → ${src}`)
        if (!selfClosing && !line.includes('</demo>')) {
          while (i < lines.length && !lines[i].includes('</demo>'))
            i++
        }
        i++
        continue
      }
    }
    out.push(line)
    i++
  }

  if (changed && apply)
    await fs.writeFile(file, `${out.join('\n').replace(/\n{3,}/g, '\n\n')}`)
  return changed
}

async function main() {
  const dirs = await fs.readdir(COMPONENTS)
  let count = 0
  for (const dir of dirs) {
    if (dir.startsWith('.') || dir.endsWith('.md'))
      continue
    for (const name of ['index.zh-CN.md', 'index.en-US.md']) {
      const file = path.join(COMPONENTS, dir, name)
      if (await exists(file)) {
        if (await cleanFile(file))
          count++
      }
    }
  }
  console.log(`${apply ? 'Cleaned' : 'Would clean'} ${count} files`)
}

main().catch((e) => {
  console.error(e)
  process.exit(1)
})
