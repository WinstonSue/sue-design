---
title: Sue Design
---

Following the Sue Design specification, we developed a Vue UI library `@w-sue/design-web-vue` that contains a set of high quality components for building rich, interactive user interfaces.

<div class="pic-plus">
  <img width="150" draggable="false" src="../../../assets/vue.svg"/>
  <span>=</span>
  <img width="190" draggable="false" src="../../../assets/sue-design.svg"/>
</div>

---

## ✨ Features

- 🌈 Enterprise-class UI designed for web applications.
- 📦 A set of high-quality Vue3 components out of the box.
- 🛡 Written in TypeScript with predictable static types.
- ⚙️ Share the Sue Design React design resource system.
- 🌍 Internationalization support for dozens of languages.
- 🎨 Powerful theme customization in every detail.

## Environment Support

- Modern browsers
- Server-side Rendering
- [Electron](https://www.electronjs.org/)

| Edge | Firefox | Chrome | Safari | Opera | Electron |
| --- | --- | --- | --- | --- | --- |
| Edge | last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

> Dropped support of IE8 after `vue3`. `@w-sue/design-web-vue` does not support IE by default. We recommend starting from `vue@3.5.x` version.

## Version

## Installation

### Using npm or yarn or pnpm or bun

**We recommend using [npm](https://www.npmjs.com/) or [yarn] or [pnpm](https://pnpm.io/) or [bun](https://bun.sh/) to install**, it not only makes development easier, but also allow you to take advantage of the rich ecosystem of Javascript packages and tooling.

These commands are available after the first release to the public npm registry.

<InstallDependencies npm='$ npm install @w-sue/design-web-vue @w-sue/design-spec --save' yarn='$ yarn add @w-sue/design-web-vue @w-sue/design-spec' pnpm='$ pnpm install @w-sue/design-web-vue @w-sue/design-spec --save' bun='$ bun add @w-sue/design-web-vue @w-sue/design-spec'></InstallDependencies>

If you are in a bad network environment, you can try other registries and tools like [cnpm].

### Import in Browser

Add `script` and `link` tags in your browser and use the global variable `SueDesignWebVue`.

Prefer package imports (SSOT: `@w-sue/design-spec` + this package’s `sue.css`):

```ts
import '@w-sue/design-spec/reset.css'
import '@w-sue/design-web-vue/dist/sue.css'
```

> **We strongly discourage loading the entire files** this will add bloat to your application and make it more difficult to receive bugfixes and updates.

> Note: You should import `vue`, `dayjs` before using `design-web-vue.js`.

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>Import in browser demo</title>
    <link href="https://cdn.jsdelivr.net/npm/@w-sue/design-spec@latest/spec-assets/reset.css" rel="stylesheet" />
    <link href="https://cdn.jsdelivr.net/npm/@w-sue/design-web-vue@latest/dist/sue.css" rel="stylesheet" />
  </head>

  <body>
    <div id="app">
      {{msg}}
      <sue-button type="primary">click</sue-button>
    </div>

    <script>window.process = { env: { NODE_ENV: 'production' } }</script>
    <script src="https://cdn.jsdelivr.net/npm/vue/dist/vue.global.js"></script>
    <!-- dayjs + all dependent plugins must be loaded before @w-sue/design-web-vue -->
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/dayjs.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/plugin/advancedFormat.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/plugin/customParseFormat.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/plugin/localeData.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/plugin/weekday.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/plugin/weekOfYear.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/dayjs@1.11.9/plugin/weekYear.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@w-sue/design-web-vue@latest/dist/design-web-vue.js"></script>
    <script>
      const { createApp } = Vue;
      const app = createApp({
        setup {
          return {
            msg: "hello @w-sue/design-web-vue",
          };
        },
      });
      app.use(SueDesignWebVue.default);
      app.mount("#app");
    </script>
  </body>
</html>
```

## Usage

```vue
<template>
  <sue-date-picker />
</template>
```

### Use modularized @w-sue/design-web-vue

`@w-sue/design-web-vue` is a Pure ESM project and supports ES modules tree shaking by default.

### TypeScript

`@w-sue/design-web-vue` is written in TypeScript with complete definitions.

## Links

- [Home page](/index-cn)
- [Components](/components/overview-cn)
