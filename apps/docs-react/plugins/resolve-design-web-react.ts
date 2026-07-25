import type { Plugin } from 'vite'
import path from 'node:path'
import fs from 'node:fs'

const componentsRoot = path.resolve(import.meta.dirname, '../../../packages/design-web-react/components')

function resolveDesignWebReact(id: string): string | null {
  if (id === '@ylib/design-web-react')
    return path.join(componentsRoot, 'index.ts')
  if (id.startsWith('@ylib/design-web-react/')) {
    const sub = id.slice('@ylib/design-web-react/'.length)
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
