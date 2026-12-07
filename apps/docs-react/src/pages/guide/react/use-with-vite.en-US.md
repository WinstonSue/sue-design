---
group:
  title: Basic Usage
order: 2
title: Usage with Vite
---

[Vite](https://vite.dev/) is one of the best React application development tools. Let's use `Sue Design` within it.

## Install and Initialization

Before all start, you may need install [yarn](https://github.com/yarnpkg/yarn/) or [pnpm](https://pnpm.io/) or [bun](https://bun.sh/).

<InstallDependencies npm='$ npm create vite sue-design-demo' yarn='$ yarn create vite sue-design-demo' pnpm='$ pnpm create vite sue-design-demo' bun='$ bun create vite sue-design-demo'></InstallDependencies>

The tool will create and initialize environment and dependencies automatically, please try config your proxy setting, or use another npm registry if any network errors happen during it.

Then we go inside `sue-design-demo` install dependencies and start it.

```bash
$ cd sue-design-demo
$ npm install
$ npm run dev
```

Open the browser at http://localhost:5173/. It renders a header saying `Vite + React` on the page.

## Import Sue Design

Below is the default directory structure.

```
├── public
│   └── vite.svg
├── src
│   └── assets
│       └── react.svg
│   ├── App.css
│   ├── App.js
│   ├── index.css
│   ├── main.js
│   └── logo.svg
├── index.html
├── package.json
└── vite.config.ts
```

Now we install `Sue Design` from yarn or npm or pnpm or bun.

<InstallDependencies npm='$ npm install @w-sue/design-web-react --save' yarn='$ yarn add @w-sue/design-web-react' pnpm='$ pnpm install @w-sue/design-web-react --save' bun='$ bun add @w-sue/design-web-react'></InstallDependencies>

Modify `src/App.js`, import Button component from `Sue Design`.

```jsx
import React from 'react';
import { Button } from '@w-sue/design-web-react';

const App = () => (
  <div className="App">
    <Button type="primary">Button</Button>
  </div>
);

export default App;
```

OK, you should now see a blue primary button displayed on the page. Next you can choose any components of `Sue Design` to develop your application. Visit other workflows of `Vite` at its [User Guide](https://vite.dev/).

We are successfully running Sue Design components now, go build your own application!
