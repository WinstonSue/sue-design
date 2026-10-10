import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve('packages/design-web-react')
const outDir = path.resolve('docs/reliability')
const files = []

function walk(dir) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules' || entry.name === 'dist') continue
      walk(full)
    } else if (/__tests__\/.+\.test\.tsx?$/.test(full.replaceAll('\\', '/'))) {
      files.push(full)
    }
  }
}

walk(path.join(root, 'components'))
files.sort()

function disposition(rel) {
  const base = path.basename(rel)
  if (base.startsWith('image.test.')) {
    return {
      action: 'playwright-visual',
      reason: '截图与视觉基线改到 Playwright，且只在 Chromium 上比对基线。',
    }
  }
  if (base.startsWith('a11y.test.')) {
    return {
      action: 'playwright-a11y',
      reason: '真实浏览器里的 axe 与键盘检查改到 Playwright，覆盖 Chromium、Firefox、WebKit。',
    }
  }
  if (base.startsWith('type.test.')) {
    return {
      action: 'compile-and-vitest',
      reason: '类型断言走独立 tsc；文件里的运行时断言仍由 Vitest 执行。',
    }
  }
  if (base === 'node.test.tsx' || base === 'node.test.ts') {
    return {
      action: 'vitest-node',
      reason: 'SSR / Node 环境单独成项目，避免被 jsdom 根配置覆盖。',
    }
  }
  if (base.startsWith('demo-semantic.')) {
    return {
      action: 'vitest-semantic',
      reason: '语义 demo 快照留在 Vitest jsdom。',
    }
  }
  if (base.startsWith('demo.') || base.startsWith('demo-extend.')) {
    return {
      action: 'vitest-demo',
      reason: 'demo 渲染快照留在 Vitest jsdom，示例从文档站 demo 目录加载。',
    }
  }
  if (base.includes('semantic')) {
    return {
      action: 'vitest-semantic',
      reason: '语义 classNames/styles 单测留在 Vitest jsdom。',
    }
  }
  return {
    action: 'vitest-unit',
    reason: '仍在使用的实现单测，迁到 Vitest jsdom，不因工具缺失而跳过。',
  }
}

const counts = {}
const lines = [
  '# React 测试迁移清单',
  '',
  `组件 \`__tests__\` 共 ${files.length} 个文件。删除只允许用于已撤销的公开 API、重复用例或明确不支持的环境；本轮没有删除仍在使用的实现测试。`,
  '',
  '| 文件 | 处置 | 原因 |',
  '| --- | --- | --- |',
]

for (const file of files) {
  const rel = path.relative(root, file)
  const item = disposition(rel)
  counts[item.action] = (counts[item.action] || 0) + 1
  lines.push(`| \`${rel}\` | ${item.action} | ${item.reason} |`)
}

lines.push('', '## 汇总', '')
for (const [action, count] of Object.entries(counts).sort()) {
  lines.push(`- ${action}: ${count}`)
}
lines.push('')

fs.mkdirSync(outDir, { recursive: true })
const target = path.join(outDir, 'react-test-inventory.md')
fs.writeFileSync(target, lines.join('\n'))
console.log(target)
console.log(counts)
console.log('total', files.length)
