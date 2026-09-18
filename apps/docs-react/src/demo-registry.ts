import type { ComponentType } from 'react'
import { getDemoId, normalizeDemoSrc } from '@/utils/getDemoId'

export const demoLoaders = import.meta.glob<{ default: ComponentType }>(
  '/src/pages/**/demo/*.{tsx,ts}',
)

export const demoSources = import.meta.glob<string>(
  '/src/pages/**/demo/*.{tsx,ts}',
  { query: '?raw', import: 'default' },
)

const loaderById: Record<string, () => Promise<{ default: ComponentType }>> = {}
const sourceById: Record<string, () => Promise<string>> = {}

for (const filePath of Object.keys(demoLoaders)) {
  const id = getDemoId(filePath)
  loaderById[id] = demoLoaders[filePath] as () => Promise<{ default: ComponentType }>
  const sourceLoader = demoSources[filePath]
  if (sourceLoader)
    sourceById[id] = sourceLoader
}

export function getDemoLoader(src: string) {
  const normalized = normalizeDemoSrc(src)
  return demoLoaders[normalized]
    ?? demoLoaders[`${normalized.replace(/\.tsx$/, '.ts')}`]
    ?? (!/\.(tsx|ts)$/.test(normalized)
      ? (demoLoaders[`${normalized}.tsx`] ?? demoLoaders[`${normalized}.ts`])
      : undefined)
}

export function getDemoLoaderById(id: string) {
  return loaderById[id]
}

export function getDemoSourceLoader(src: string) {
  const normalized = normalizeDemoSrc(src)
  const id = getDemoId(normalized)
  return demoSources[normalized]
    ?? demoSources[`${normalized.replace(/\.tsx$/, '.ts')}`]
    ?? sourceById[id]
}
