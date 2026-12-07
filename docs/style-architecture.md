# Style architecture（策略 B）

## Layers

| Layer | Package | Responsibility |
|-------|---------|----------------|
| Spec SSOT | `@w-sue/design-spec` | foundation / seed / light-dark aliases / component contracts, `reset.css`, optional `tokens.css` |
| Web implementation | `@w-sue/design-web-vue` / `@w-sue/design-web-react` | CSS-in-JS component styles + `dist/sue.css` extract |
| Consumers | `apps/docs-*`, business apps | Import package paths only; never commit generated CSS |

```text
@w-sue/design-spec
  ├── spec-assets/{foundation,tokens}.ts (SSOT)
  ├── spec-assets/reset.css
  └── spec-assets/tokens.css     (@generated)
        │
        ├── {seedTokens,foundation}.generated.ts → design-web-vue / design-web-react seed.ts
        │
@w-sue/design-web-*  build:style → dist/sue.css
        │
apps / business → reset.css + runtime CSS-in-JS, or sue.css when zeroRuntime
```

## Consumer contract

Runtime CSS-in-JS is the default source. It covers every component. Those rules are unlayered unless the app turns on `StyleProvider` `layer`; the layer name is then `sue`.

`dist/sue.css` is a separate static extract, published already wrapped in `@layer sue`, with `hashed: false`.

- Vue's file includes date, time, and calendar styles.
- React's file does not. The extract entry cannot load `@rc-component/picker` under Node ESM, so DatePicker, TimePicker, and Calendar are absent.

Do not write `@import ".../sue.css" layer(sue)`. The file is already in `@layer sue`; another `layer()` nests it as `sue.sue` and misses the runtime layer. `reset.css` is still assigned with `layer(reset)`.

**Runtime only**

```ts
import '@w-sue/design-spec/reset.css'
// do not import sue.css
```

Date, time, and calendar styles come from runtime.

**zeroRuntime**

Turn on `theme.zeroRuntime` and import that package's `sue.css`. Runtime injection stops.

- Vue: the static file is the full component set.
- React: DatePicker, TimePicker, and Calendar have no styles.

**Both (True North today, React)**

Import React `sue.css` and leave runtime on. This is not zeroRuntime. Date, time, and calendar styles come only from runtime. Every other component is styled twice. Without `StyleProvider layer`, unlayered runtime rules beat `@layer sue`, so the file neither overrides mounted components nor fills the picker gap. With `layer`, both live in `sue`; equal specificity follows source order, and non-picker components are still duplicate CSS.

**Tailwind v4**

Declare order before any `@layer sue` rule, including SSR-injected runtime styles. `sue` sits after `base` and before `utilities`.

```css
@layer theme, base, reset, sue, components, utilities;

@import "tailwindcss";
@import "@w-sue/design-spec/reset.css" layer(reset);
@import "@w-sue/design-web-react/dist/sue.css";
/* Vue: @w-sue/design-web-vue/dist/sue.css */
```

```tsx
import { ConfigProvider, StyleProvider } from '@w-sue/design-web-react'

<StyleProvider layer>
  <ConfigProvider>{children}</ConfigProvider>
</StyleProvider>
```

`layer` is a boolean. The name `sue` comes from `genStyleUtils`. The subtree must include `ConfigProvider` so icon reset styles join the same layer. Vue already exports `StyleProvider`.

- Vue and React each ship their own `dist/sue.css` (same filename, **not** shared content).
- Do not mix the two framework CSS files.
- `antd.css` and package-local `dist/reset.css` are removed; use the paths above.

## Build commands

```bash
pnpm --filter @w-sue/design-spec run generate:web-seed   # seed + tokens.css
pnpm --filter @w-sue/design-spec run design-spec:validate # assets + seed drift check
pnpm --filter @w-sue/design-web-vue run build:style       # dist/sue.css
pnpm --filter @w-sue/design-web-react run build:style     # dist/sue.css (vitest extract)
```

Docs apps run `build:style` in `predev` / `prebuild` so `dist/sue.css` exists before Vite starts.

## Semver

| Change | Package bump |
|--------|----------------|
| reset / seedTokens / tokens.css | `@w-sue/design-spec` |
| Component style / `sue.css` content | corresponding `@w-sue/design-web-*` |
| Remove `antd.css` / `dist/reset.css` paths | major (already applied in this migration) |

## Token flow

1. Edit `spec-assets/foundation.ts` (gray, alpha, neutral parameters, elevation, radius, motion, controls) and `tokens.ts` (seed and semantic mirrors).
2. Run `generate:web-seed`: writes seedTokens.generated.ts and foundation.generated.ts in both frameworks, plus tokens.css. Foundation generated data includes neutralPalette, gray and shadowLayers with role/light/dark alpha. Do not edit generated files.
3. Runtime derives custom seed backgrounds/text with neutralPalette percentages. Shadow geometry/composition comes from foundation, projections use colorShadow, and hairlines select black/white from background brightness.
4. React/Vue `spec-contract.test.ts` compare getDesignToken light/dark with the same alias mirrors and component factories with componentTokens. CSS spellings are normalized; numbers retain runtime precision. Mirrors document supported defaults, not the complete runtime API.
5. tokens.css contains `:root, [data-theme="light"]`, `[data-theme="dark"]` and a high resolution hairline block. Foundation variables use --sue-gray/alpha/radius/elevation/motion/control names; alias variables retain runtime naming. Pair data-theme with defaultAlgorithm/darkAlgorithm.
6. Run `generate:design-md` for docs-react/public/design.md. `design-spec:validate` checks structure, references, generated framework files, CSS and design.md for drift.
7. Standard components use semantic aliases and component tokens; custom Frames/Figma may use foundation. Fixed foundation grays are not modified by runtime seed overrides.

## Visual compatibility

Visual default changes in 0.x receive a minor bump for design-spec and both framework packages (0.2.0). Skill packages with changed content also receive a minor bump. Preserve runtime token names, Sue blue, functional color algorithms, body line heights and control heights. Migration overrides live in `docs/reliability/MIGRATION.zh-CN.md` and theme customization guides.

Foundation numerical reference: [openai/apps-sdk-ui](https://github.com/openai/apps-sdk-ui). Sue uses its own token names, schema and generation pipeline.
