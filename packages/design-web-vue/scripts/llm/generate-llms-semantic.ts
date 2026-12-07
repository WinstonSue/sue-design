/**
 * Thin wrapper: Vue docs LLM semantic generation via shared pipeline.
 */
import path from 'node:path'
import { generateLlmsSemantic } from '../../../../scripts/llm/generate-llms-semantic'
import { getRepoRoot } from '../../../../scripts/llm/utils'

async function main() {
  const repoRoot = getRepoRoot()
  await generateLlmsSemantic({
    componentsDir: path.resolve(repoRoot, 'apps/docs-vue/src/pages/components'),
    siteDir: path.resolve(repoRoot, 'apps/docs-vue/public'),
    packageName: '@w-sue/design-web-vue',
  })
}

main().catch((error) => {
  console.error(error)
  process.exit(1)
})
