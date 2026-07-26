import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distDir = path.resolve(__dirname, '../dist')

describe('dist exports', () => {
  it('has renamed bundle and style files', () => {
    expect(fs.existsSync(path.join(distDir, 'index.js'))).toBe(true)
    expect(fs.existsSync(path.join(distDir, 'design-web-react.esm.js'))).toBe(true)
    expect(fs.existsSync(path.join(distDir, 'sue.css'))).toBe(true)
    const css = fs.readFileSync(path.join(distDir, 'sue.css'), 'utf8')
    expect(css).toMatch(/\.sue-/)
  })
})
