/**
 * Generate docs SSOT manifest from apps/docs-vue (menu + demo basenames).
 * Output: scripts/parity/docs-vue-manifest.json
 *
 * Usage: pnpm exec tsx scripts/parity/generate-docs-vue-manifest.ts
 */
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const REPO_ROOT = path.resolve(__dirname, '../../../..')
const VUE_COMPONENTS = path.join(REPO_ROOT, 'apps/docs-vue/src/pages/components')
const OUT = path.join(__dirname, 'docs-vue-manifest.json')

/** Menu keys / grouping mirrored from apps/docs-vue/src/config/menu/components.ts */
export const VUE_COMPONENT_MENU = [
  { key: '/components/overview', group: null, tag: null },
  { key: '/components/changelog', group: null, tag: 'version' },
  {
    key: 'general',
    group: 'general',
    children: [
      '/components/button',
      '/components/float-button',
      '/components/icon',
      '/components/editable-text',
    ],
  },
  {
    key: 'layoutGroup',
    group: 'layout',
    children: [
      '/components/divider',
      '/components/flex',
      '/components/grid',
      '/components/layout',
      '/components/masonry',
      '/components/space',
      '/components/splitter',
    ],
  },
  {
    key: 'navigation',
    group: 'navigation',
    children: [
      '/components/anchor',
      '/components/breadcrumb',
      '/components/dropdown',
      '/components/context-menu',
      '/components/menu',
      '/components/pagination',
      '/components/tabs',
    ],
  },
  {
    key: 'data-entry',
    group: 'data-entry',
    children: [
      '/components/auto-complete',
      '/components/cascader',
      '/components/checkbox',
      '/components/color-picker',
      '/components/date-picker',
      '/components/form',
      '/components/input',
      '/components/input-number',
      '/components/mentions',
      '/components/radio',
      '/components/rate',
      '/components/select',
      '/components/slider',
      '/components/switch',
      '/components/time-picker',
      '/components/transfer',
      '/components/tree-select',
      '/components/upload',
    ],
  },
  {
    key: 'data-display',
    group: 'data-display',
    children: [
      '/components/avatar',
      '/components/badge',
      '/components/calendar',
      '/components/card',
      '/components/carousel',
      '/components/collapse',
      '/components/descriptions',
      '/components/empty',
      '/components/image',
      '/components/popover',
      '/components/qr-code',
      '/components/segmented',
      '/components/statistic',
      '/components/table',
      '/components/tag',
      '/components/timeline',
      '/components/tooltip',
      '/components/tour',
      '/components/tree',
    ],
  },
  {
    key: 'feedback',
    group: 'feedback',
    children: [
      '/components/alert',
      '/components/drawer',
      '/components/message',
      '/components/modal',
      '/components/notification',
      '/components/popconfirm',
      '/components/progress',
      '/components/skeleton',
      '/components/spin',
      '/components/watermark',
    ],
  },
  {
    key: 'other',
    group: 'other',
    children: [
      '/components/affix',
      '/components/app',
      '/components/border-beam',
      '/components/config-provider',
    ],
  },
] as const

const GROUP_LABELS: Record<string, { 'zh-CN': string, 'en-US': string }> = {
  general: { 'zh-CN': '通用', 'en-US': 'General' },
  layout: { 'zh-CN': '布局', 'en-US': 'Layout' },
  navigation: { 'zh-CN': '导航', 'en-US': 'Navigation' },
  'data-entry': { 'zh-CN': '数据录入', 'en-US': 'Data Entry' },
  'data-display': { 'zh-CN': '数据展示', 'en-US': 'Data Display' },
  feedback: { 'zh-CN': '反馈', 'en-US': 'Feedback' },
  other: { 'zh-CN': '其他', 'en-US': 'Other' },
}

const COMPONENT_TAGS: Record<string, string> = {
  '/components/border-beam': '1.3.0',
}

/** docs-vue folder name for a menu slug (same as menu key; changelog is root md). */
export function vueDocsDir(slug: string): string | null {
  if (slug === 'changelog')
    return null
  return slug
}

/** docs-react folder name for a menu slug. */
export function reactDocsDir(slug: string): string | null {
  if (slug === 'changelog')
    return 'changelog'
  return slug
}

function flattenMenuKeys(): string[] {
  const keys: string[] = []
  for (const item of VUE_COMPONENT_MENU) {
    if ('children' in item && item.children) {
      for (const child of item.children)
        keys.push(child.replace('/components/', ''))
    }
    else if (item.key.startsWith('/components/')) {
      keys.push(item.key.replace('/components/', ''))
    }
  }
  return keys
}

async function listDemoBasenames(demoDir: string): Promise<string[]> {
  try {
    const entries = await fs.readdir(demoDir)
    return entries
      .filter(name => name.endsWith('.vue'))
      .map(name => name.replace(/\.vue$/, ''))
      .sort((a, b) => a.localeCompare(b))
  }
  catch {
    return []
  }
}

async function main() {
  const menuKeys = flattenMenuKeys()
  const demos: Record<string, string[]> = {}

  for (const slug of menuKeys) {
    const dir = vueDocsDir(slug)
    if (!dir) {
      demos[slug] = []
      continue
    }
    demos[slug] = await listDemoBasenames(path.join(VUE_COMPONENTS, dir, 'demo'))
  }

  const menuEntries: Array<{
    key: string
    slug: string
    group: string | null
    groupLabel: { 'zh-CN': string, 'en-US': string } | null
    tag: string | null
    reactDir: string | null
    vueDir: string | null
  }> = []

  for (const item of VUE_COMPONENT_MENU) {
    if ('children' in item && item.children) {
      const group = item.group
      for (const child of item.children) {
        const slug = child.replace('/components/', '')
        menuEntries.push({
          key: child,
          slug,
          group,
          groupLabel: group ? GROUP_LABELS[group] : null,
          tag: COMPONENT_TAGS[child] ?? null,
          reactDir: reactDocsDir(slug),
          vueDir: vueDocsDir(slug),
        })
      }
    }
    else {
      const slug = item.key.replace('/components/', '')
      menuEntries.push({
        key: item.key,
        slug,
        group: null,
        groupLabel: null,
        tag: item.tag === 'version' ? 'version' : (item.tag ?? null),
        reactDir: reactDocsDir(slug),
        vueDir: vueDocsDir(slug),
      })
    }
  }

  const manifest = {
    generatedAt: new Date().toISOString(),
    source: 'apps/docs-vue/src/pages/components + config/menu/components.ts',
    menuKeys,
    menuEntries,
    demos,
  }

  await fs.writeFile(OUT, `${JSON.stringify(manifest, null, 2)}\n`)
  console.log(`Wrote ${OUT} (${menuKeys.length} components, ${Object.values(demos).flat().length} demos)`)
}

main().catch((err) => {
  console.error(err)
  process.exit(1)
})
