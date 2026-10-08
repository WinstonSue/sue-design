# Style imports（Vue）

Static styles follow **Strategy B**.

Runtime CSS-in-JS is the default and covers every component. `dist/sue.css` is the full static extract, already wrapped in `@layer sue`. Import it for `zeroRuntime`. Do not add `layer(sue)` on that import.

```ts
import '@sue/design-spec/reset.css'
import '@sue/design-web-vue/dist/sue.css' // zeroRuntime / prebuilt CSS, already @layer sue
```

Tailwind v4. Declare order before any `@layer sue` rule:

```css
@layer theme, base, reset, sue, components, utilities;

@import "tailwindcss";
@import "@sue/design-spec/reset.css" layer(reset);
@import "@sue/design-web-vue/dist/sue.css";
```

`StyleProvider` `layer` is a boolean. Runtime styles join `@layer sue` only when it is on.

Do **not** import `@sue/design-web-vue/dist/antd.css` or `@sue/design-web-vue/dist/reset.css` (removed).

Seed tokens are authored in `@sue/design-spec` (`tokens.source === "design-spec"`). Full architecture: `docs/style-architecture.md` in the monorepo root.
