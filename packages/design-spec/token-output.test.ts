import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const packageRoot = path.dirname(fileURLToPath(import.meta.url))
const repoRoot = path.resolve(packageRoot, '../..')

const vueShadow = fs.readFileSync(
  path.join(repoRoot, 'packages/design-web-vue/src/theme/themes/shadowLayers.generated.ts'),
  'utf8',
)
const reactShadow = fs.readFileSync(
  path.join(repoRoot, 'packages/design-web-react/components/theme/themes/shadowLayers.generated.ts'),
  'utf8',
)
const css = fs.readFileSync(path.join(packageRoot, 'spec-assets/tokens.css'), 'utf8')

describe('published token css and shadow layers', () => {
  it('keeps one shadow-layer source for both frameworks', () => {
    expect(reactShadow).toBe(vueShadow)
    expect(reactShadow).toContain('alpha: 0.03')
    expect(reactShadow).toContain('alpha: 0.02')
    expect(reactShadow).not.toContain('alpha: 0.05,\n    { offset: "0 1px 6px -1px"')
  })

  it('serializes suffix tokens with runtime css variable names and units', () => {
    expect(css).toContain('--sue-font-size-sm: 12px;')
    expect(css).toContain('--sue-padding-xxs: 4px;')
    expect(css).toContain('--sue-padding-md: 20px;')
    expect(css).toContain('--sue-line-height-lg:')
    expect(css).not.toContain('--sue-font-size-s-m')
    expect(css).not.toContain('--sue-padding-x-x-s')
    expect(css).not.toContain('--sue-padding-m-d')
  })
})
