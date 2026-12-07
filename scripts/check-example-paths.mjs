import fs from 'node:fs'
import path from 'node:path'

const roots = ['apps/docs-vue', 'apps/docs-react', 'README.md']
const forbidden = [
  /@w-sue\/design-web-react\/es\//,
  /@w-sue\/design-web-vue\/core\//,
  /@w-sue\/design-web-react\/lib\//,
  /@w-sue\/design-web-vue\/es\//,
]

const files = []
function walk(target) {
  if (!fs.existsSync(target)) return
  const stat = fs.statSync(target)
  if (stat.isFile()) {
    files.push(target)
    return
  }
  for (const entry of fs.readdirSync(target, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist') continue
    walk(path.join(target, entry.name))
  }
}
for (const root of roots) walk(root)

const hits = []
for (const file of files) {
  if (!/\.(md|mdx|tsx|ts|vue|jsx|js)$/.test(file)) continue
  const text = fs.readFileSync(file, 'utf8')
  for (const pattern of forbidden) {
    if (pattern.test(text)) hits.push(`${file}: ${pattern}`)
  }
}

if (hits.length) {
  console.error(hits.join('\n'))
  process.exit(1)
}
console.log(`example paths ok (${files.length} files scanned)`)
