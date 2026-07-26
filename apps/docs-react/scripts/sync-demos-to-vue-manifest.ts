/**
 * Align docs-react demos with Vue SSOT manifest:
 * - remove React demos not present in Vue
 * - report missing demos (optional --stub to create minimal placeholders)
 *
 * Usage:
 *   tsx scripts/sync-demos-to-vue-manifest.ts
 *   tsx scripts/sync-demos-to-vue-manifest.ts --apply
 *   tsx scripts/sync-demos-to-vue-manifest.ts --apply --stub
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const MANIFEST = path.resolve(
  __dirname,
  '../../../packages/design-web-react/scripts/parity/docs-vue-manifest.json',
)
const COMPONENTS = path.resolve(__dirname, '../src/pages/components')
const apply = process.argv.includes('--apply')
const stub = process.argv.includes('--stub')

interface Manifest {
  demos: Record<string, string[]>
  menuEntries: Array<{ slug: string, reactDir: string | null }>
}

const STUB = `import React from 'react'

/** Placeholder demo — port from docs-vue SSOT. */
const App: React.FC = () => <div>TODO: port from docs-vue</div>

export default App
`

async function listReactDemos(dir: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(dir)
    return entries
      .filter(name => /\.(tsx|ts|jsx|js)$/.test(name))
      .map(name => name.replace(/\.(tsx|ts|jsx|js)$/, ''))
  }
  catch {
    return []
  }
}

async function main() {
  const manifest = JSON.parse(await fs.readFile(MANIFEST, 'utf8')) as Manifest
  let removed = 0
  let stubbed = 0
  const missingReport: Record<string, string[]> = {}

  for (const [slug, vueDemos] of Object.entries(manifest.demos)) {
    const reactDir = slug === 'changelog' ? null : slug
    if (!reactDir)
      continue
    const demoDir = path.join(COMPONENTS, reactDir, 'demo')
    const reactDemos = await listReactDemos(demoDir)
    const vueSet = new Set(vueDemos)
    const reactSet = new Set(reactDemos)

    const extras = reactDemos.filter(d => !vueSet.has(d))
    const missing = vueDemos.filter(d => !reactSet.has(d))

    if (missing.length)
      missingReport[slug] = missing

    for (const name of extras) {
      const file = path.join(demoDir, `${name}.tsx`)
      // also try other extensions
      const candidates = ['.tsx', '.ts', '.jsx', '.js'].map(ext => path.join(demoDir, `${name}${ext}`))
      for (const candidate of candidates) {
        try {
          await fs.access(candidate)
          if (apply) {
            await fs.unlink(candidate)
            console.log(`REMOVED ${path.relative(COMPONENTS, candidate)}`)
          }
          else {
            console.log(`[dry] REMOVE ${path.relative(COMPONENTS, candidate)}`)
          }
          removed++
          break
        }
        catch {
          // try next
        }
      }
      void file
    }

    if (stub && missing.length) {
      await fs.mkdir(demoDir, { recursive: true })
      for (const name of missing) {
        const target = path.join(demoDir, `${name}.tsx`)
        try {
          await fs.access(target)
        }
        catch {
          if (apply) {
            await fs.writeFile(target, STUB)
            console.log(`STUB ${path.relative(COMPONENTS, target)}`)
            stubbed++
          }
          else {
            console.log(`[dry] STUB ${path.relative(COMPONENTS, target)}`)
          }
        }
      }
    }
  }

  console.log(`\nExtras ${apply ? 'removed' : 'to remove'}: ${removed}`)
  console.log(`Missing components: ${Object.keys(missingReport).length}`)
  console.log(`Missing demos: ${Object.values(missingReport).flat().length}`)
  if (stub)
    console.log(`Stubs ${apply ? 'written' : 'planned'}: ${stubbed}`)
  else if (Object.keys(missingReport).length) {
    console.log('\nMissing (use --stub --apply to create placeholders):')
    for (const [slug, names] of Object.entries(missingReport))
      console.log(`  ${slug}: ${names.join(', ')}`)
  }
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
