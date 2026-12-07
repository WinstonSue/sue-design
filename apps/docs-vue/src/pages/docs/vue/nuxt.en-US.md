---
title: Nuxt
---

`@w-sue/design-web-vue/nuxt` is the official Nuxt module for `@w-sue/design-web-vue`.

## Version Requirements

- Nuxt >= 4.0.0
- Vue >= 3.5.0
- @w-sue/design-web-vue >= 1.0.4
- @w-sue/design-web-vue >= 1.0.1

## Installation

```shell
npx nuxi@latest module add @w-sue/design-web-vue/nuxt
```

Or install dependencies manually:

<InstallDependencies
  npm='$ npm i -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
  yarn='$ yarn add -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
  pnpm='$ pnpm add -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
  bun='$ bun add -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
/>

## Configuration

```ts
export default defineNuxtConfig({
  modules: ['@w-sue/design-web-vue/nuxt'],
})
```

The module config key is `Sue Design`.

## Usage

Import functional icons from `@lucide/vue`. The component library no longer re-exports icons.

```vue
<script setup>
import { House } from '@lucide/vue'
</script>

<template>
  <sue-button type="primary">Primary</sue-button>
  <House size="1em" />
</template>
```

By default, components are registered with prefix `A`, for example `AButton`, `ATable`, and `AQrcode`.

## Styles

Add reset styles:

```ts
export default defineNuxtConfig({
  css: ['@w-sue/design-spec/reset.css'],
})
```

If you use zero-runtime theme mode (recommended), also include:

```ts
export default defineNuxtConfig({
  css: [
    '@w-sue/design-spec/reset.css',
    '@w-sue/design-web-vue/dist/sue.css',
  ],
})
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `prefix` | `string` | `'A'` | Prefix for all auto-registered components. |
| `include` | `ComponentName[]` | `undefined` | Only register listed components. Higher priority than `exclude`. |
| `exclude` | `ComponentName[]` | `undefined` | Exclude listed components when `include` is not set. |

Notes:

- Icons are imported from `@lucide/vue`, not auto-registered by this module.
- `ComponentName` is exported from the module type definitions.

## Full Example

`assets/entry.css`

```css
@import "@w-sue/design-spec/reset.css";

```

```ts
export default defineNuxtConfig({
  modules: ['@w-sue/design-web-vue/nuxt'],
  css: ['~/assets/entry.css'],
  Sue Design: {
    prefix: 'A',
    include: ['Button', 'Table', 'QRCode'],
  },
})
```
