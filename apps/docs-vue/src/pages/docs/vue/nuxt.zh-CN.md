---
title: Nuxt支持
---

`@w-sue/design-web-vue/nuxt` 是 `@w-sue/design-web-vue` 官方提供的 Nuxt 模块。

## 版本要求

- Nuxt >= 4.0.0
- Vue >= 3.5.0
- @w-sue/design-web-vue >= 1.0.4
- @w-sue/design-web-vue >= 1.0.1

## 安装

```shell
npx nuxi@latest module add @w-sue/design-web-vue/nuxt
```

或手动安装依赖：

<InstallDependencies
  npm='$ npm i -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
  yarn='$ yarn add -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
  pnpm='$ pnpm add -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
  bun='$ bun add -D @w-sue/design-web-vue/nuxt @w-sue/design-web-vue @w-sue/design-web-vue'
/>

## 配置

```ts
export default defineNuxtConfig({
  modules: ['@w-sue/design-web-vue/nuxt'],
})
```

模块的配置键是 `Sue Design`。

## 使用

功能图标请从 `@lucide/vue` 导入。组件库不再重导出图标。

```vue
<script setup>
import { House } from '@lucide/vue'
</script>

<template>
  <sue-button type="primary">Primary</sue-button>
  <House size="1em" />
</template>
```

默认情况下，组件会以 `A` 前缀注册，比如 `AButton`、`ATable`、`AQrcode`。

## 样式

引入基础重置样式：

```ts
export default defineNuxtConfig({
  css: ['@w-sue/design-spec/reset.css'],
})
```

如果你使用 zero-runtime 主题模式(推荐模式)，还需要引入：

```ts
export default defineNuxtConfig({
  css: [
    '@w-sue/design-spec/reset.css',
    '@w-sue/design-web-vue/dist/sue.css',
  ],
})
```

## 选项

| 选项 | 类型 | 默认值 | 说明 |
| --- | --- | --- | --- |
| `prefix` | `string` | `'A'` | 自动注册组件的统一前缀。 |
| `include` | `ComponentName[]` | `undefined` | 仅注册列表中的组件，优先级高于 `exclude`。 |
| `exclude` | `ComponentName[]` | `undefined` | 当未设置 `include` 时，排除列表中的组件。 |

说明：

- 图标从 `@lucide/vue` 导入，不再由该模块自动注册。
- `ComponentName` 类型可从模块类型定义中获取。

## 完整示例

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
