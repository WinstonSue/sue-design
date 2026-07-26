import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { describe, expect, it } from 'vitest'
import { extractStyleText } from './extract-runner'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distOutput = path.resolve(__dirname, '../../dist/sue.css')

describe('build-style extract', () => {
  it('writes a non-trivial sue.css', async () => {
    const styleText = await extractStyleText()
    expect(styleText.length).toBeGreaterThan(1000)
    await fs.mkdir(path.dirname(distOutput), { recursive: true })
    await fs.writeFile(distOutput, styleText)
  }, 120_000)
})
