export interface GuideMenuItem {
  key: string
  label: string
  labelEn: string
}

export interface GuideMenuGroup {
  title: string
  items: GuideMenuItem[]
}

/** Core guides aligned with docs-vue `/docs/vue/*` (Vue SSOT). */
const coreGuides: GuideMenuItem[] = [
  { key: '/guide/react/introduce', label: '介绍', labelEn: 'Introduction' },
  { key: '/guide/react/getting-started', label: '快速上手', labelEn: 'Getting Started' },
  { key: '/guide/react/llms', label: 'LLMs.txt', labelEn: 'LLMs.txt' },
  { key: '/guide/react/skills', label: 'Skills', labelEn: 'Skills' },
  { key: '/guide/react/customize-theme', label: '定制主题', labelEn: 'Customize Theme' },
  { key: '/guide/react/compatible-style', label: '样式兼容', labelEn: 'CSS Compatible' },
  { key: '/guide/react/i18n', label: '国际化', labelEn: 'Internationalization' },
  { key: '/guide/react/common-props', label: '通用属性', labelEn: 'Common Props' },
  { key: '/guide/react/faq', label: '常见问题', labelEn: 'FAQ' },
]

/** React-only integration pages — kept secondary, not Vue parity. */
const integrationGuides: GuideMenuItem[] = [
  { key: '/guide/react/use-with-vite', label: '在 Vite 中使用', labelEn: 'Usage with Vite' },
  { key: '/guide/react/use-with-next', label: '在 Next.js 中使用', labelEn: 'Usage with Next.js' },
  { key: '/guide/react/use-with-umi', label: '在 Umi 中使用', labelEn: 'Usage with Umi' },
  { key: '/guide/react/use-with-rsbuild', label: '在 Rsbuild 中使用', labelEn: 'Usage with Rsbuild' },
  { key: '/guide/react/use-with-farm', label: '在 Farm 中使用', labelEn: 'Usage with Farm' },
  { key: '/guide/react/use-with-refine', label: '使用 Refine', labelEn: 'Usage with Refine' },
]

/** Design specs appendix — reference only, not Vue parity. */
const specAppendix: GuideMenuItem[] = [
  { key: '/guide/spec/introduce', label: '介绍', labelEn: 'Introduction' },
]

export const guideMenuGroups: GuideMenuGroup[] = [
  {
    title: '指南',
    items: coreGuides,
  },
  {
    title: '集成',
    items: integrationGuides,
  },
  {
    title: '设计规范（参考）',
    items: specAppendix,
  },
]
