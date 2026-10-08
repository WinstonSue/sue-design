import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { extractStyleText } from './extract-runner'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distOutput = path.resolve(__dirname, '../../dist/sue.css')

function wrapSueLayer(css: string) {
  const body = css.trim()
  if (!body)
    return ''
  return `@layer sue {\n${body}\n}\n`
}

describe('build-style extract', () => {
  it('writes a non-trivial sue.css', async () => {
    const styleText = await extractStyleText()
    expect(styleText.length).toBeGreaterThan(1000)
    expect(styleText).not.toContain('@layer')
    // Input compact still names `.sue-picker-range`. Panel, dropdown, and calendar
    // rules come only from the picker extract, which this entry cannot load.
    expect(styleText).not.toContain('.sue-picker-panel')
    expect(styleText).not.toContain('.sue-picker-dropdown')
    expect(styleText).not.toContain('.sue-picker-calendar')
    expect(styleText).toContain('.sue-modal-confirm')
    expect(styleText).toContain('.sue-modal-confirm.sue-modal .sue-modal-container{padding:var(--sue-padding-content-vertical-lg) var(--sue-padding-content-horizontal-lg);}')
    expect(styleText).toContain('.sue-modal-confirm.sue-modal .sue-modal-body{padding:var(--sue-modal-confirm-body-padding);}')
    const published = wrapSueLayer(styleText)
    expect(published.startsWith('@layer sue {')).toBe(true)
    expect(published).not.toContain('.sue-picker-panel')
    expect(published).not.toContain('.sue-picker-dropdown')
    expect(published).not.toContain('.sue-picker-calendar')
    await fs.mkdir(path.dirname(distOutput), { recursive: true })
    await fs.writeFile(distOutput, published)
  }, 120_000)
})
