import type { ComponentType } from 'react'
import type { RouteObject } from 'react-router-dom'
import DocsRouteError from '@/components/DocsRouteError'
import { DocsRoot } from '@/context/DocsTheme'
import DocsLayout from '@/layouts/DocsLayout'
import DemoLayout from '@/layouts/DemoLayout'
import Home from '@/pages/Home'

const enComponents = import.meta.glob<{ default: ComponentType }>(
  '/src/pages/components/*/index.en-US.md',
)
const cnComponents = import.meta.glob<{ default: ComponentType }>(
  '/src/pages/components/*/index.zh-CN.md',
)
const guideDocs = import.meta.glob<{ default: ComponentType }>(
  '/src/pages/guide/**/*.md',
)

function buildComponentRoutes(): RouteObject[] {
  const routes: RouteObject[] = []
  for (const filePath in enComponents) {
    const slug = filePath.match(/\/components\/([^/]+)\//)?.[1]
    if (!slug)
      continue
    const loadEn = enComponents[filePath]
    routes.push({
      path: `/components/${slug}`,
      errorElement: <DocsRouteError />,
      lazy: async () => {
        const mod = await loadEn()
        return { Component: mod.default }
      },
    })
    const cnPath = filePath.replace('index.en-US.md', 'index.zh-CN.md')
    const loadCn = cnComponents[cnPath]
    if (loadCn) {
      routes.push({
        path: `/components/${slug}-cn`,
        errorElement: <DocsRouteError />,
        lazy: async () => {
          const mod = await loadCn()
          return { Component: mod.default }
        },
      })
    }
  }
  return routes
}

function buildGuideRoutes(): RouteObject[] {
  const routes: RouteObject[] = []
  for (const filePath in guideDocs) {
    let routePath = filePath
      .replace('/src/pages/guide', '/guide')
      .replace(/\/index\.(zh-CN|en-US)\.md$/, '')
      .replace(/\.(zh-CN|en-US)\.md$/, (m) => {
        return m.includes('zh-CN') ? '-cn' : ''
      })
    if (routePath.endsWith('-cn-cn'))
      routePath = routePath.replace(/-cn-cn$/, '-cn')
    const load = guideDocs[filePath]
    routes.push({
      path: routePath,
      errorElement: <DocsRouteError />,
      lazy: async () => {
        const mod = await load()
        return { Component: mod.default }
      },
    })
  }
  return routes
}

export const routes: RouteObject[] = [
  {
    element: <DocsRoot />,
    children: [
      {
        path: '/~demos/:demoId',
        errorElement: <DocsRouteError />,
        element: <DemoLayout />,
      },
      {
        element: <DocsLayout />,
        children: [
          { path: '/', element: <Home /> },
          ...buildComponentRoutes(),
          ...buildGuideRoutes(),
        ],
      },
    ],
  },
]
