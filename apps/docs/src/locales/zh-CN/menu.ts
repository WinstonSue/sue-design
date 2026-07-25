const menuLocales = {
  header: {
    docs: {
      vue: '研发',
    },
    components: '组件',
    blog: '博客',
    pro: '扩展',
    resources: '资源',
    sponsor: '赞助',
    playground: 'Playground',
    mirror: '国内镜像',
  },

  docs: {
    vue: {
      introduce: '介绍',
      use: '如何使用',
      gettingStarted: '快速上手',
      ai: 'AI',
      llms: 'LLMs.txt',
      skills: 'Skills',
      nuxt: 'Nuxt',
      advancedUse: '进阶使用',
      unocss: 'UnoCSS',
      tailwindcss: 'Tailwind CSS',
      customizeTheme: '定制主题',
      compatibleStyle: '样式兼容',
      i18n: '国际化',
      commonProps: '通用属性',
      other: '其他',
      faq: '常见问题',
    },
  },
} as const

export default menuLocales

type DeepStringLeaves<T>
  = T extends string ? string
    : T extends Record<PropertyKey, any>
      ? { [K in keyof T]: DeepStringLeaves<T[K]> }
      : never

export type Menu = DeepStringLeaves<typeof menuLocales>
