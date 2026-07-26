---
title: Nuxt
---

`@sue/design-web-vue/nuxt` is the official Nuxt module for `@sue/design-web-vue`.

## Version Requirements

- Nuxt >= 4.0.0
- Vue >= 3.5.0
- @sue/design-web-vue >= 1.0.4
- @sue/design-web-vue >= 1.0.1

## Installation

```shell
npx nuxi@latest module add @sue/design-web-vue/nuxt
```

Or install dependencies manually:

<InstallDependencies
  npm='$ npm i -D @sue/design-web-vue/nuxt @sue/design-web-vue @sue/design-web-vue'
  yarn='$ yarn add -D @sue/design-web-vue/nuxt @sue/design-web-vue @sue/design-web-vue'
  pnpm='$ pnpm add -D @sue/design-web-vue/nuxt @sue/design-web-vue @sue/design-web-vue'
  bun='$ bun add -D @sue/design-web-vue/nuxt @sue/design-web-vue @sue/design-web-vue'
/>

## Configuration

```ts
export default defineNuxtConfig({
  modules: ['@sue/design-web-vue/nuxt'],
  antd: {
    icon: true,
  },
})
```

The module config key is `antd`.

## Usage

```vue
<template>
  <yc-button type="primary">Primary</yc-button>
  <HomeOutlined />
</template>
```

By default, components are registered with prefix `A`, for example `AButton`, `ATable`, and `AQrcode`.

## Styles

Add reset styles:

```ts
export default defineNuxtConfig({
  css: ['@sue/design-web-vue/dist/reset.css'],
})
```

If you use zero-runtime theme mode (recommended), also include:

```ts
export default defineNuxtConfig({
  css: [
    '@sue/design-web-vue/dist/reset.css',
    '@sue/design-web-vue/dist/antd.css',
  ],
})
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `boolean` | `false` | Enable auto-registration for `@sue/design-web-vue`. |
| `prefix` | `string` | `'A'` | Prefix for all auto-registered components. |
| `include` | `ComponentName[]` | `undefined` | Only register listed components. Higher priority than `exclude`. |
| `exclude` | `ComponentName[]` | `undefined` | Exclude listed components when `include` is not set. |
| `includeIcons` | `IconName[]` | `undefined` | Only register listed icons. Higher priority than `excludeIcons`. |
| `excludeIcons` | `IconName[]` | `undefined` | Exclude listed icons when `includeIcons` is not set. |

Notes:

- `includeIcons` and `excludeIcons` work only when `icon` is enabled.
- `ComponentName` and `IconName` are exported from the module type definitions.

## Full Example

`assets/entry.css`

```css
@import "@sue/design-web-vue/dist/reset.css";

```

```ts
export default defineNuxtConfig({
  modules: ['@sue/design-web-vue/nuxt'],
  css: ['~/assets/entry.css'],
  antd: {
    prefix: 'A',
    icon: true,
    include: ['Button', 'Table', 'QRCode'],
    includeIcons: ['HomeOutlined', 'SearchOutlined'],
  },
})
```
