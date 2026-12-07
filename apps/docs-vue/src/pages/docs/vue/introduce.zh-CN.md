---
title: Sue Design
---

`@w-sue/design-web-vue` 是基于 Sue Design 设计体系的 Vue 实现，提供了丰富的高质量 Vue 组件，帮助开发者快速构建现代化的 Web 应用。

<div class="pic-plus">
  <img width="150" draggable="false" src="../../../assets/vue.svg"/>
  <span>=</span>
  <img width="190" draggable="false" src="../../../assets/sue-design.svg"/>
</div>

---

## ✨ 特性

- 🌈 提炼自企业级中后台产品的交互语言和视觉风格。
- 📦 开箱即用的高质量 Vue3 组件。
- 🛡 使用 TypeScript 开发，提供完整的类型定义文件。
- ⚙️ 与 Sue Design React 共享设计资源体系。
- 🌍 数十个国际化语言支持。
- 🎨 深入每个细节的主题定制能力。

## 兼容环境

- 现代浏览器
- 支持服务端渲染。
- [Electron](https://www.electronjs.org/)

| Edge | Firefox | Chrome | Safari | Opera | Electron |
| --- | --- | --- | --- | --- | --- |
| Edge | last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

> `vue3` 之后不再支持 IE8。 `@w-sue/design-web-vue` 默认不支持 IE。推荐从`vue@3.5.x`版本开始使。

## 版本

## 安装

### 使用 npm 或 yarn 或 pnpm 或 bun 安装

**我们推荐使用 [npm](https://www.npmjs.com/) 或 [yarn] 或 [pnpm](https://pnpm.io/zh/) 或 [bun](https://bun.sh/) 的方式进行开发**，不仅可在开发环境轻松调试，也可放心地在生产环境打包部署使用，享受整个生态圈和工具链带来的诸多好处。

以下命令可在包首次公开发布到 npm 官方仓库后使用。

<InstallDependencies npm='$ npm install @w-sue/design-web-vue @w-sue/design-spec --save' yarn='$ yarn add @w-sue/design-web-vue @w-sue/design-spec' pnpm='$ pnpm install @w-sue/design-web-vue @w-sue/design-spec --save' bun='$ bun add @w-sue/design-web-vue @w-sue/design-spec'></InstallDependencies>

如果你的网络环境不佳，推荐使用 [cnpm]。

### 浏览器引入

在浏览器中使用 `script` 和 `link` 标签直接引入文件，并使用全局变量 `SueDesignWebVue`。

推荐通过包路径引入样式（SSOT：`@w-sue/design-spec` + 本包 `sue.css`）：

```ts
import '@w-sue/design-spec/reset.css'
import '@w-sue/design-web-vue/dist/sue.css'
```

> **强烈不推荐使用已构建文件**，这样无法按需加载，而且难以获得底层依赖模块的 bug 快速修复支持。

> 注意：`design-web-vue.js` 依赖 `vue`、`dayjs`，请确保提前引入这些文件。

```html
<!doctype html>
<html lang="zh-CN">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>浏览器引入 Demo</title>
    <link href="https://cdn.jsdelivr.net/npm/@w-sue/design-spec@latest/spec-assets/reset.css" rel="stylesheet" />
    <link href="https://cdn.jsdelivr.net/npm/@w-sue/design-web-vue@latest/dist/sue.css" rel="stylesheet" />
  </head>

  <body>
    <div id="app">
      {{msg}}
      <sue-button type="primary">点击</sue-button>
    </div>

    <script>window.process = { env: { NODE_ENV: 'production' } }</script>
    <script src="https://cdn.jsdelivr.net/npm/vue/dist/vue.global.js"></script>
    <!-- dayjs + 所有依赖插件必须在 @w-sue/design-web-vue 之前加载 -->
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

## 示例

```vue
<template>
  <sue-date-picker />
</template>
```

### 按需加载

`@w-sue/design-web-vue` 是一个完全的 Pure ESM 的项目，默认支持 tree shaking。

### TypeScript

`@w-sue/design-web-vue` 使用 TypeScript 进行书写并提供了完整的定义文件。

## 链接

- [首页](/index-cn)
- [所有组件](/components/overview-cn)
