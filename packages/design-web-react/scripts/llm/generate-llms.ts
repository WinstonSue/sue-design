/**
 * Thin wrapper: React docs LLM text generation via shared pipeline.
 */
import path from 'node:path'
import { generateLlms } from '../../../../scripts/llm/generate-llms'
import { getRepoRoot } from '../../../../scripts/llm/utils'

async function main() {
  const repoRoot = getRepoRoot()
  await generateLlms({
    pagesDir: path.resolve(repoRoot, 'apps/docs-react/src/pages'),
    siteDir: path.resolve(repoRoot, 'apps/docs-react/public'),
    docsDirs: ['components', 'guide'],
    frameworkTitle: 'Ylib Design - React UI library',
    frameworkDescription:
      'Ylib Design provides React components aligned with `@sue/design-web-vue`, focusing on API parity and consistent visual semantics.',
    defaultDemoExt: 'tsx',
  })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
