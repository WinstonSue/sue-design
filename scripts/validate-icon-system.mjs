#!/usr/bin/env node

import fs from 'node:fs'
import path from 'node:path'

const ROOT = path.resolve(import.meta.dirname, '..')

const SCAN_DIRS = [
  'packages/design-web-react/components',
  'packages/design-web-vue/src',
  'apps/docs-react/src',
  'apps/docs-vue/src',
  'apps/prototype/src',
  'packages/design-spec/spec-assets',
  'packages/design-web-skill/skill-references/skill-assets',
  'packages/design-ui-skill/skill-assets',
]

const SKIP_NAME = new Set([
  'validate-icon-system.mjs',
])

const FORBIDDEN = [
  { id: 'ant-design-icons', pattern: /@ant-design\/icons/ },
  { id: 'iconfont-api', pattern: /createFromIconfontCN/ },
  { id: 'two-tone-api', pattern: /twoToneColor|getTwoToneColor|setTwoToneColor/ },
  { id: 'ant-icon-context', pattern: /IconContext\.Provider|from ['"]@ant-design\/icons['"][\s\S]{0,200}IconContext/ },
  { id: 'legacy-theme-export', pattern: /from ['"][^'"]*_util\/icons['"]/ },
  { id: 'legacy-theme-suffix', pattern: /\b(?:HomeOutlined|SettingFilled|SmileTwoTone|StarOutlined|StarFilled|StarTwoTone)\b/ },
]

const errors = []

function walk(dir, acc = []) {
  if (!fs.existsSync(dir)) return acc
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.name === 'node_modules' || entry.name === 'dist' || entry.name === '.cache') continue
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) walk(full, acc)
    else if (/\.(tsx?|jsx?|vue|md|mjs|css)$/.test(entry.name) && !SKIP_NAME.has(entry.name)) acc.push(full)
  }
  return acc
}

for (const rel of SCAN_DIRS) {
  for (const file of walk(path.join(ROOT, rel))) {
    const source = fs.readFileSync(file, 'utf8')
    const relative = path.relative(ROOT, file)
    if (relative.includes(`${path.sep}__tests__${path.sep}`) || relative.includes(`${path.sep}tests${path.sep}`)) {
      continue
    }
    for (const rule of FORBIDDEN) {
      if (rule.pattern.test(source)) {
        errors.push(`${relative}: leftover ${rule.id}`)
      }
    }
  }
}

const reactIndex = path.join(ROOT, 'packages/design-web-react/components/index.ts')
const vueIndex = path.join(ROOT, 'packages/design-web-vue/src/index.ts')
for (const file of [reactIndex, vueIndex]) {
  if (!fs.existsSync(file)) continue
  const source = fs.readFileSync(file, 'utf8')
  if (/export \* from ['"]\.\/_util\/icons['"]/.test(source) || /from ['"]@ant-design\/icons['"]/.test(source)) {
    errors.push(`${path.relative(ROOT, file)}: package still re-exports icons`)
  }
}

const LUCIDE_FILE_IMPORT = /import\s*\{[^}]*\bFile\s*(?:,|\})[^}]*\}\s*from\s*['"](?:lucide-react|@lucide\/vue)['"]/
const NATIVE_FILE_USE = /\binstanceof\s+File\b|\bnew\s+File\s*\(/
const LUCIDE_AS_INPUT = /<(?:SearchIcon|[A-Z][A-Za-z0-9]*Icon)\s+[^>]*(?:placeholder|allowClear|enterButton|onSearch)=/
for (const rel of SCAN_DIRS) {
  for (const file of walk(path.join(ROOT, rel))) {
    const source = fs.readFileSync(file, 'utf8')
    const relative = path.relative(ROOT, file)
    if (LUCIDE_FILE_IMPORT.test(source) && NATIVE_FILE_USE.test(source)) {
      errors.push(`${relative}: Lucide File import shadows native File constructor`)
    }
    if (LUCIDE_AS_INPUT.test(source)) {
      errors.push(`${relative}: Lucide icon used as Input.Search (placeholder/allowClear/enterButton/onSearch)`)
    }
  }
}

if (errors.length) {
  console.error(`icon system validation failed with ${errors.length} error(s):`)
  for (const error of errors) console.error(`- ${error}`)
  process.exit(1)
}

console.log('icon system validation passed')
