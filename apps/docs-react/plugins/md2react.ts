import type { Plugin } from 'vite'
import path from 'node:path'
import fs from 'node:fs/promises'
import { createMarkdown, loadBaseMd } from '../../docs-vue/plugins/markdown/markdown'
import { demoPlugin } from '../../docs-vue/plugins/markdown/plugins/demo'

const appRoot = path.resolve(import.meta.dirname, '..')
const pagesRoot = path.join(appRoot, 'src/pages')

const md = createMarkdown()({
  root: pagesRoot,
  config(m) {
    loadBaseMd(m)
    m.use(demoPlugin, { root: pagesRoot })
    // Shiki async fences break sync render paths in this app; code blocks stay plain pre/code.
  },
})

export function md2reactPlugin(): Plugin {
  return {
    name: 'docs-react-md2react',
    enforce: 'pre',
    async transform(_code, id) {
      const fileId = id.split('?')[0]
      if (!fileId.includes(`${path.sep}src${path.sep}pages${path.sep}`) || !fileId.endsWith('.md'))
        return null
      const code = await fs.readFile(fileId, 'utf8')
      const env: Record<string, unknown> = {
        id: fileId,
      }
      const html = await md.renderAsync(code, env)
      const frontmatter = (env as { frontmatter?: Record<string, unknown> }).frontmatter ?? {}
      const envTitle = (env as { title?: string }).title
      const fmTitle = typeof frontmatter.title === 'string' ? frontmatter.title : ''
      const title = (envTitle && String(envTitle).trim()) || fmTitle || ''
      return {
        code: `
import { createElement } from 'react'
import { MdDocPage } from '@/components/MdDocPage'
export default function Page() {
  return createElement(MdDocPage, {
    html: ${JSON.stringify(html)},
    frontmatter: ${JSON.stringify(frontmatter)},
    title: ${JSON.stringify(String(title))},
  })
}
`,
        map: null,
      }
    },
  }
}
