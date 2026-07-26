/**
 * Thin wrapper: Vue docs LLM text generation via shared pipeline.
 */
import path from 'node:path'
import { generateLlms } from '../../../../scripts/llm/generate-llms'
import { getRepoRoot } from '../../../../scripts/llm/utils'

async function main() {
  const repoRoot = getRepoRoot()
  await generateLlms({
    pagesDir: path.resolve(repoRoot, 'apps/docs-vue/src/pages'),
    siteDir: path.resolve(repoRoot, 'apps/docs-vue/public'),
    docsDirs: ['components', 'docs'],
    frameworkTitle: 'Ylib Design - Vue 3 UI library',
    frameworkDescription:
      'Ylib Design provides Vue 3 components aligned with Ant Design, focusing on API parity and consistent visual semantics.',
    defaultDemoExt: 'vue',
  })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
