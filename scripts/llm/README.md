# Shared LLM docs pipeline

Shared generators for `@sue/design-web-vue` and `@sue/design-web-react`.

- `generateLlms` — scan docs markdown + demos → `llms.txt` / `llms-full*.txt`
- `generateLlmsSemantic` — scan `_semantic*` demos → `llms-semantic*.md|json`

Package entrypoints (thin wrappers only — no local utils duplicate):

- `packages/design-web-vue/scripts/llm/generate-llms*.ts` → `apps/docs-vue`
- `packages/design-web-react/scripts/llm/generate-llms*.ts` → `apps/docs-react`

Run:

```bash
pnpm --filter @sue/design-web-vue build:llm
pnpm --filter @sue/design-web-react build:llm
```
