# Style architecture（策略 B）

## Layers

| Layer | Package | Responsibility |
|-------|---------|----------------|
| Spec SSOT | `@sue/design-spec` | `seedTokens` / alias docs, `reset.css`, optional `tokens.css` |
| Web implementation | `@sue/design-web-vue` / `@sue/design-web-react` | CSS-in-JS component styles + `dist/sue.css` extract |
| Consumers | `apps/docs-*`, business apps | Import package paths only; never commit generated CSS |

```text
@sue/design-spec
  ├── spec-assets/tokens.ts      (seed SSOT)
  ├── spec-assets/reset.css
  └── spec-assets/tokens.css     (@generated)
        │
        ├── seedTokens.generated.ts → design-web-vue / design-web-react seed.ts
        │
@sue/design-web-*  build:style → dist/sue.css
        │
apps / business → import reset + (optional) sue.css
```

## Consumer contract

**Default (runtime CSS-in-JS)**

```ts
import '@sue/design-spec/reset.css'
// components inject styles via ConfigProvider
```

**zeroRuntime / static CSS**

```css
@layer reset, sue;
@import "@sue/design-spec/reset.css" layer(reset);
@import "@sue/design-web-vue/dist/sue.css" layer(sue);
/* or @sue/design-web-react/dist/sue.css */
```

- Vue and React each ship their own `dist/sue.css` (same filename, **not** shared content).
- Do not mix the two framework CSS files.
- `antd.css` and package-local `dist/reset.css` are removed; use the paths above.

## Build commands

```bash
pnpm --filter @sue/design-spec run generate:web-seed   # seed + tokens.css
pnpm --filter @sue/design-spec run design-spec:validate # assets + seed drift check
pnpm --filter @sue/design-web-vue run build:style       # dist/sue.css
pnpm --filter @sue/design-web-react run build:style     # dist/sue.css (vitest extract)
```

Docs apps run `build:style` in `predev` / `prebuild` so `dist/sue.css` exists before Vite starts.

## Semver

| Change | Package bump |
|--------|----------------|
| reset / seedTokens / tokens.css | `@sue/design-spec` |
| Component style / `sue.css` content | corresponding `@sue/design-web-*` |
| Remove `antd.css` / `dist/reset.css` paths | major (already applied in this migration) |

## Token flow

1. Edit `packages/design-spec/spec-assets/tokens.ts` (`source: "design-spec"`).
2. Run `generate:web-seed` (writes `seedTokens.generated.ts` + `tokens.css`).
3. Web `seed.ts` spreads `specSeedTokens` + package-local preset colors (React may keep `pink`).
4. `design-spec:validate --check` fails on drift.
