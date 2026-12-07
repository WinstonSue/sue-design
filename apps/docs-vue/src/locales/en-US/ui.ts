export default {
  themeBtn: {
    system: 'Follow System',
    light: 'Light Theme',
    dark: 'Dark Theme',
    compact: 'Compact Theme',
    aiTheme: 'AI Generated Theme',
    themeEditor: 'Theme Editor',
    aiThemeModal: {
      title: 'AI Theme Editor',
      content: '@w-sue/design-web-vue shares the same theme token system with Sue Design, allowing you to use Sue Design\'s AI Theme Editor to customize themes for your @w-sue/design-web-vue projects',
      okText: 'Go',
      cancelText: 'Cancel',
    },
  },

  codeDemo: {
    type: {
      typescript: 'TypeScript',
      javascript: 'JavaScript',
    },
    action: {
      externalLink: 'Open in new window',
      openPlayground: 'Open in Playground',
      expandCode: 'Expand Code',
      expandedCode: 'Collapse Code',
      stackblitz: 'Open in StackBlitz',
      copied: 'Copied Success',
      copy: 'Copy Code',
    },
  },

  docSearch: {
    placeholder: 'Search docs and components...',
    emptyText: 'No results found',
    loadingText: 'Loading search index...',
    sections: {
      components: 'Components',
      docs: 'Docs',
      blog: 'Blog',
    },
  },

  geoRedirect: {
    title: 'Use China optimized site?',
    content: 'We detected you are visiting from China. Would you like to switch to the China-optimized channel on www.@sue/design-web-vue.cn?',
    okText: 'Switch Now',
    cancelText: 'Stay Here',
  },
} as const
