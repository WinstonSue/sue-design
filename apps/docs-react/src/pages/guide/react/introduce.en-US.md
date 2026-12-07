---
order: 0
title: Sue Design of React
---

Following the Sue Design specification, we developed a React UI library `@w-sue/design-web-react` that contains a set of high quality components and demos for building rich, interactive user interfaces.

---

## ✨ Features

- 🌈 Enterprise-class UI designed for web applications.
- 📦 A set of high-quality React components out of the box.
- 🛡 Written in TypeScript with predictable static types.
- ⚙️ Whole package of design resources and development tools.
- 🌍 Internationalization support for dozens of languages.
- 🎨 Powerful theme customization in every detail.

## Environment Support

- Modern browsers
- Server-side Rendering
- [Electron](https://www.electronjs.org/)

| Edge | Firefox | Chrome | Safari | Opera | Electron |
| --- | --- | --- | --- | --- | --- |
| Edge | last 2 versions | last 2 versions | last 2 versions | last 2 versions | last 2 versions |

> `@w-sue/design-web-react` targets modern browsers and no longer supports Internet Explorer.

## Version 

## Installation

### Using npm or yarn or pnpm or bun

**We recommend using [npm](https://www.npmjs.com/) or [yarn](https://github.com/yarnpkg/yarn/) or [pnpm](https://pnpm.io/) or [bun](https://bun.sh/) to install**, it not only makes development easier, but also allow you to take advantage of the rich ecosystem of Javascript packages and tooling.

These commands are available after the first release to the public npm registry.

<InstallDependencies npm='$ npm install @w-sue/design-web-react @w-sue/design-spec --save' yarn='$ yarn add @w-sue/design-web-react @w-sue/design-spec' pnpm='$ pnpm install @w-sue/design-web-react @w-sue/design-spec --save' bun='$ bun add @w-sue/design-web-react @w-sue/design-spec'></InstallDependencies>

If you are in a bad network environment, you can try other registries and tools like [cnpm](https://github.com/cnpm/cnpm).

### Import in Browser

Add `script` and `link` tags in your browser and use the global variable `SueDesignWebReact`.

We provide `design-web-react.js` under the [dist](https://unpkg.com/browse/@w-sue/design-web-react/dist/) folder. Styles come from `@w-sue/design-spec/reset.css` and `@w-sue/design-web-react/dist/sue.css`.

> **We strongly discourage loading the entire files** this will add bloat to your application and make it more difficult to receive bugfixes and updates.

> Note: You should import `react`, `react-dom`, `dayjs` before using `design-web-react.js`.

## Usage

```jsx
import React from 'react';
import { DatePicker } from '@w-sue/design-web-react';

const App = () => {
  return <DatePicker />;
};

export default App;
```

### Use modularized @w-sue/design-web-react

`@w-sue/design-web-react` supports ES modules tree shaking by default.

### TypeScript

`@w-sue/design-web-react` provides a built-in ts definition.

## Links

- [Home page](/)
- China Mirrors
- [Components](/components/overview)
- [Change Log](/changelog)
- [rc-components](https://react-component.github.io/)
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
- Landing Pages
- Ant Motion
- Scaffold Market
- Developer Instruction
- Versioning Release Note
- [FAQ](/docs/react/faq)
- CodeSandbox Template for bug reports
- Awesome Sue Design
- [Customize Theme](/docs/react/customize-theme)
- How to Apply for Being A Collaborator

## Non-React Implementations

React is used to encapsulate a library of components which embody our design language. We welcome the community to implement our design system [in other front-end frameworks](/docs/spec/introduce#front-end-implementation) of their choice.

## Companies using Sue Design

Sue Design is widely used for building enterprise-level websites both domestically and internationally. You can refer to wappalyzer for reference data. If your company or product uses Sue Design, let us know here!

## Contributing

Please read our CONTRIBUTING.md first.

If you'd like to help us improve Sue Design, just create a Pull Request. Feel free to report bugs and issues here.

> If you're new to posting issues, we ask that you read [_How To Ask Questions The Smart Way_](https://www.catb.org/~esr/faqs/smart-questions.html) and How to Ask a Question in Open Source Community and [How to Report Bugs Effectively](https://www.chiark.greenend.org.uk/~sgtatham/bugs.html) prior to posting. Well written bug reports help us help you!

## Need Help?

For questions on how to use Sue Design, please post questions using the `Q&A` tag.

As always, we encourage experienced users to help those who are not familiar with `Sue Design`!
