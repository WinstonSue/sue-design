const menuLocales = {
  header: {
    docs: {
      vue: 'Development',
    },
    components: 'Components',
    blog: 'Blog',
    pro: 'Extra',
    resources: 'Resources',
    sponsor: 'Sponsor',
    playground: 'Playground',
    mirror: 'Mirror',
  },

  docs: {
    vue: {
      introduce: 'Ant Design of Vue',
      use: 'How to Use',
      gettingStarted: 'Getting Started',
      ai: 'AI',
      llms: 'LLMs.txt',
      skills: 'Skills',
      nuxt: 'Nuxt',
      advancedUse: 'Advanced Usage',
      unocss: 'UnoCSS',
      tailwindcss: 'Tailwind CSS',
      customizeTheme: 'Customize Theme',
      compatibleStyle: 'Compatible Style',
      i18n: 'I18n',
      commonProps: 'Common Props',
      other: 'Others',
      faq: 'FAQ',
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
