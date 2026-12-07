---
order: 0
title: Sue Design of React
---

`@w-sue/design-web-react` 是基于 Sue Design 设计体系的 React UI 组件库，适合企业级中后台产品与前台桌面网站。

---

## ✨ 特性

- 🌈 提炼自企业级中后台产品的交互语言和视觉风格。
- 📦 开箱即用的高质量 React 组件。
- 🛡 使用 TypeScript 开发，提供完整的类型定义文件。
- ⚙️ 全链路开发和设计工具体系。
- 🌍 数十个国际化语言支持。
- 🎨 深入每个细节的主题定制能力。

## 兼容环境

- 现代浏览器
- 支持服务端渲染。
- [Electron](https://www.electronjs.org/)

| Edge | Firefox | Chrome | Safari | Opera | Electron |
| --- | --- | --- | --- | --- | --- |
| Edge | last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

> `@w-sue/design-web-react` 面向现代浏览器，不再支持 Internet Explorer。

## 版本

## 安装

### 使用 npm 或 yarn 或 pnpm 或 bun 安装

**我们推荐使用 [npm](https://www.npmjs.com/) 或 [yarn](https://github.com/yarnpkg/yarn/) 或 [pnpm](https://pnpm.io/zh/) 或 [bun](https://bun.sh/) 的方式进行开发**，不仅可在开发环境轻松调试，也可放心地在生产环境打包部署使用，享受整个生态圈和工具链带来的诸多好处。

以下命令可在包首次公开发布到 npm 官方仓库后使用。

<InstallDependencies npm='$ npm install @w-sue/design-web-react @w-sue/design-spec --save' yarn='$ yarn add @w-sue/design-web-react @w-sue/design-spec' pnpm='$ pnpm install @w-sue/design-web-react @w-sue/design-spec --save' bun='$ bun add @w-sue/design-web-react @w-sue/design-spec'></InstallDependencies>

如果你的网络环境不佳，推荐使用 [cnpm](https://github.com/cnpm/cnpm)。

### 浏览器引入

在浏览器中使用 `script` 和 `link` 标签直接引入文件，并使用全局变量 `SueDesignWebReact`。

我们在 npm 发布包内的 dist 目录下提供了 `design-web-react.js`。样式请使用 `@w-sue/design-spec/reset.css` 与 `@w-sue/design-web-react/dist/sue.css`。

> **强烈不推荐使用已构建文件**，这样无法按需加载，而且难以获得底层依赖模块的 bug 快速修复支持。

> 注意：`design-web-react.js` 依赖 `react`、`react-dom`、`dayjs`，请确保提前引入这些文件。

## 示例

```jsx
import React from 'react';
import { DatePicker } from '@w-sue/design-web-react';

const App = () => {
  return <DatePicker />;
};

export default App;
```

### 按需加载

`@w-sue/design-web-react` 默认支持基于 ES modules 的 tree shaking。

### TypeScript

`@w-sue/design-web-react` 使用 TypeScript 进行书写并提供了完整的定义文件。

## 链接

- [首页](/index-cn)
- [所有组件](/components/overview-cn)
- 国内镜像
- [更新日志](/changelog)
- [React 底层基础组件](https://react-component.github.io/)
- Sue Design Icons
- Sue Design Colors
- 🆕 Sue Design X
- Sue Design Pro
- Pro Components
- Sue Design Mobile
- Sue Design Mini
- Sue Design Charts
- Sue Design Web3
- 🤖 Sue Design CLI
- 动效
- 首页模板集
- 脚手架市场
- 设计规范速查手册
- 开发者说明
- 版本发布规则
- [常见问题](/docs/react/faq)
- CodeSandbox 模板 for bug reports
- Awesome Sue Design
- [定制主题](/docs/react/customize-theme)
- 成为社区协作成员

## 非 React 的实现

我们采用 React 封装了一套 Sue Design 的组件库，其他语言的 UI 实现可以参考[此处](/docs/spec/introduce-cn#%E5%89%8D%E7%AB%AF%E5%AE%9E%E7%8E%B0)。

## 谁在使用

Sue Design 广泛用于国内外的企业级网站搭建，可以查看 [wappalyzer](https://www.wappalyzer.com/technologies/ui-frameworks/sue-design) 作为参考数据。如果你的公司和产品使用了 Sue Design，欢迎到 这里 留言。

## 如何贡献

在任何形式的参与前，请先阅读 贡献者文档。如果你希望参与贡献，欢迎提交 Pull Request，或给我们 报告 Bug。

> 强烈推荐阅读 《提问的智慧》、《如何向开源社区提问题》 和 [《如何有效地报告 Bug》](https://www.chiark.greenend.org.uk/%7Esgtatham/bugs-cn.html)、[《如何向开源项目提交无法解答的问题》](https://zhuanlan.zhihu.com/p/25795393)，更好的问题更容易获得帮助。

## 社区互助

如果您在使用的过程中碰到问题，可以通过下面几个途径寻求帮助，同时我们也鼓励资深用户通过下面的途径给新人提供帮助。

通过 GitHub Discussions 提问时，建议使用 `Q&A` 标签。
