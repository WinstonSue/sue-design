/**
 * Ensures docs-react component demos match Vue SSOT manifest basenames.
 */
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const MANIFEST = path.resolve(__dirname, '../scripts/parity/docs-vue-manifest.json')
const DOCS_COMPONENTS = path.resolve(__dirname, '../../../apps/docs-react/src/pages/components')

interface Manifest {
  demos: Record<string, string[]>
}

function listReactDemos(dir: string): string[] {
  if (!fs.existsSync(dir))
    return []
  return fs
    .readdirSync(dir)
    .filter(name => /\.(tsx|ts|jsx|js)$/.test(name))
    .map(name => name.replace(/\.(tsx|ts|jsx|js)$/, ''))
    .sort()
}

describe('docs-react demo parity with docs-vue manifest', () => {
  const manifest = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')) as Manifest

  it('has matching demo basenames for every SSOT component', () => {
    const mismatches: string[] = []
    for (const [slug, vueDemos] of Object.entries(manifest.demos)) {
      if (slug === 'changelog')
        continue
      const reactDemos = listReactDemos(path.join(DOCS_COMPONENTS, slug, 'demo'))
      const missing = vueDemos.filter(d => !reactDemos.includes(d))
      const extra = reactDemos.filter(d => !vueDemos.includes(d))
      if (missing.length || extra.length) {
        mismatches.push(
          `${slug}: missing=[${missing.join(', ')}] extra=[${extra.join(', ')}]`,
        )
      }
    }
    expect(mismatches, mismatches.join('\n')).toEqual([])
  })

  it('includes formal grid docs (not .removed_grid)', () => {
    expect(fs.existsSync(path.join(DOCS_COMPONENTS, 'grid', 'index.zh-CN.md'))).toBe(true)
    expect(fs.existsSync(path.join(DOCS_COMPONENTS, '.removed_grid'))).toBe(false)
  })
})
