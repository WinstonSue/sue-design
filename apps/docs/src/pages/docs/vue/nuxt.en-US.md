---
title: Nuxt
---

`@ylib/design-web/nuxt` is the official Nuxt module for `@ylib/design-web`.

## Version Requirements

- Nuxt >= 4.0.0
- Vue >= 3.5.0
- @ylib/design-web >= 1.0.4
- @ylib/design-web >= 1.0.1

## Installation

```shell
npx nuxi@latest module add @ylib/design-web/nuxt
```

Or install dependencies manually:

<InstallDependencies
  npm='$ npm i -D @ylib/design-web/nuxt @ylib/design-web @ylib/design-web'
  yarn='$ yarn add -D @ylib/design-web/nuxt @ylib/design-web @ylib/design-web'
  pnpm='$ pnpm add -D @ylib/design-web/nuxt @ylib/design-web @ylib/design-web'
  bun='$ bun add -D @ylib/design-web/nuxt @ylib/design-web @ylib/design-web'
/>

## Configuration

```ts
export default defineNuxtConfig({
  modules: ['@ylib/design-web/nuxt'],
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
  css: ['@ylib/design-web/dist/reset.css'],
})
```

If you use zero-runtime theme mode (recommended), also include:

```ts
export default defineNuxtConfig({
  css: [
    '@ylib/design-web/dist/reset.css',
    '@ylib/design-web/dist/antd.css',
  ],
})
```

## Options

| Option | Type | Default | Description |
| --- | --- | --- | --- |
| `icon` | `boolean` | `false` | Enable auto-registration for `@ylib/design-web`. |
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
@import "@ylib/design-web/dist/reset.css";

```

```ts
export default defineNuxtConfig({
  modules: ['@ylib/design-web/nuxt'],
  css: ['~/assets/entry.css'],
  antd: {
    prefix: 'A',
    icon: true,
    include: ['Button', 'Table', 'QRCode'],
    includeIcons: ['HomeOutlined', 'SearchOutlined'],
  },
})
```
