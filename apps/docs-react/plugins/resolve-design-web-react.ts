import type { Plugin } from 'vite'
import path from 'node:path'
import fs from 'node:fs'

const componentsRoot = path.resolve(import.meta.dirname, '../../../packages/design-web-react/components')

function resolveSubpath(sub: string): string {
  const candidates = [
    path.join(componentsRoot, `${sub}.ts`),
    path.join(componentsRoot, `${sub}.tsx`),
    path.join(componentsRoot, sub, 'index.ts'),
    path.join(componentsRoot, sub, 'index.tsx'),
  ]
  for (const c of candidates) {
    if (fs.existsSync(c))
      return c
  }
  return path.join(componentsRoot, sub)
}

function resolveDesignWebReact(id: string): string | null {
  if (id === '@w-sue/design-web-react' || id === 'antd')
    return path.join(componentsRoot, 'index.ts')

  const prefixes = ['@w-sue/design-web-react/', 'antd/es/', 'antd/lib/', 'antd/']
  for (const prefix of prefixes) {
    if (id.startsWith(prefix))
      return resolveSubpath(id.slice(prefix.length))
  }
  return null
}

export function designWebReactResolvePlugin(): Plugin {
  return {
    name: 'resolve-design-web-react-source',
    enforce: 'pre',
    resolveId(id) {
      return resolveDesignWebReact(id)
    },
  }
}
