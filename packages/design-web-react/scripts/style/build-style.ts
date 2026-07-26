import { spawn } from 'node:child_process'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const packageRoot = path.resolve(__dirname, '../..')

/**
 * Extract via vitest so @ant-design/* / @rc-component/* CJS packages are inlined
 * (same deps.inline as unit tests). Output: dist/sue.css
 */
async function buildStyle() {
  await new Promise<void>((resolve, reject) => {
    const child = spawn(
      'pnpm',
      [
        'exec',
        'vitest',
        'run',
        'scripts/style/extract-runner.test.ts',
        '--config',
        path.join(packageRoot, 'vitest.style.config.ts'),
      ],
      {
        cwd: packageRoot,
        stdio: 'inherit',
        env: {
          ...process.env,
          NODE_ENV: 'production',
        },
      },
    )
    child.on('exit', (code) => {
      if (code === 0)
        resolve()
      else
        reject(new Error(`vitest style extract exited with code ${code}`))
    })
  })
}

async function main() {
  if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1])
    await buildStyle()
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
