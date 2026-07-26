import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const distOutput = path.resolve(__dirname, '../../dist/yc.css')
const docsOutput = path.resolve(__dirname, '../../../../apps/docs-react/src/assets/yc.css')
const resetSource = path.resolve(__dirname, '../../components/style/reset.css')

/**
 * Full SSR style extraction via @ant-design/static-style-extract is blocked by Node ESM
 * resolution for some @rc-component/* entry points. Docs rely on runtime CSS-in-JS instead.
 *
 * Parity note (see docs/PARITY.md): Vue `@sue/design-web-vue` ships a full `dist/antd.css`.
 * React `dist/yc.css` remains a stub until extract is unblocked — intentional-skip, not
 * pretend-full parity.
 */
async function buildStyle() {
  let styleText = ''
  try {
    styleText = await fs.readFile(resetSource, 'utf8')
  }
  catch {
    styleText = ''
  }
  styleText += '\n.yc-btn { box-sizing: border-box; }\n'

  for (const output of [distOutput, docsOutput]) {
    await fs.mkdir(path.dirname(output), { recursive: true })
    await fs.writeFile(output, styleText)
  }
  console.log(`Style output saved to: ${distOutput}, ${docsOutput}`)
}

async function main() {
  if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1])
    await buildStyle()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
