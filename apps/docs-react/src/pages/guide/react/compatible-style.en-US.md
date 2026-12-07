---
group:
  title: Advanced
order: 1
title: CSS Compatible
---

## Default Style Compatibility

Sue Design supports the [last 2 versions of modern browsers](https://browsersl.ist/#q=defaults). If you need to be compatible with legacy browsers, please perform downgrade processing according to actual needs:

| Feature | Sue Design version | Compatibility | Minimum Chrome Version | Compatibility workaround |
| --- | --- | --- | --- | --- |
| [:where Selector](https://developer.mozilla.org/en-US/docs/Web/CSS/:where) | `>=5.0.0` | [caniuse](https://caniuse.com/?search=%3Awhere) | Chrome 88 | `<StyleProvider hashPriority="high">` |
| [CSS Logical Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties) | `>=5.0.0` | [caniuse](https://caniuse.com/css-logical-props) | Chrome 89 | `<StyleProvider transformers={[legacyLogicalPropertiesTransformer]}>` |

If you need to support older browsers, please use `@sue-design/cssinjs` StyleProvider for degradation handling according to your actual requirements.

## `:where` in selector

- Sue Design version: `>=5.0.0`
- MDN: [:where](https://developer.mozilla.org/en-US/docs/Web/CSS/:where)
- Browser Compatibility: [caniuse](https://caniuse.com/?search=%3Awhere)
- Minimum Chrome Version Supported: 88
- Default Enabled: Yes

The CSS-in-JS feature of Sue Design uses the ":where" selector by default to lower the CSS selector specificity, reducing the additional cost of adjusting custom styles when upgrading for users. However, the compatibility of the ":where" syntax is relatively poor in older browsers ([compatibility](https://developer.mozilla.org/en-US/docs/Web/CSS/:where#browser_compatibility)). In certain scenarios, if you need to support older browsers, you can use `@sue-design/cssinjs` to disable the default lowering of specificity (please ensure version consistency with Sue Design).

```tsx
import { StyleProvider } from '@sue-design/cssinjs';

// Config `hashPriority` to `high` instead of default `low`
// Which will remove `:where` wrapper
export default () => (
  <StyleProvider hashPriority="high">
    <MyApp />
  </StyleProvider>
);
```

It will turn `:where` to class selector:

```diff
--  :where(.css-bAMboO).ant-btn {
++  .css-bAMboO.ant-btn {
      color: #fff;
    }
```

Note: After turning off the `:where` downgrade, you may need to manually adjust the priority of some styles. Or you can **use PostCSS plugin** to raise application css selector priority. PostCSS provides many plugins can help on this. e.g:

- [postcss-scopify](https://www.npmjs.com/package/postcss-scopify)
- [postcss-increase-specificity](https://www.npmjs.com/package/postcss-increase-specificity)
- [postcss-add-root-selector](https://www.npmjs.com/package/postcss-add-root-selector)

Raise priority through plugin:

```diff
--  .my-btn {
++  #root .my-btn {
      background: red;
    }
```

## CSS Logical Properties

- Sue Design version: `>=5.0.0`
- MDN：[CSS Logical Properties](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Logical_Properties)
- Browser Compatibility: [caniuse](https://caniuse.com/css-logical-props)
- Minimum Chrome Version Supported: 89
- Default Enabled: Yes

To unify LTR and RTL styles, Sue Design uses CSS logical properties. For example, the original `margin-left` is replaced by `margin-inline-start`, so that it is the starting position spacing under both LTR and RTL. If you need to be compatible with older browsers, you can configure `transformers` through the `StyleProvider` of `@sue-design/cssinjs`:

```tsx
import { legacyLogicalPropertiesTransformer, StyleProvider } from '@sue-design/cssinjs';

// `transformers` provides a way to transform CSS properties
export default () => (
  <StyleProvider transformers={[legacyLogicalPropertiesTransformer]}>
    <MyApp />
  </StyleProvider>
);
```

When toggled, styles will downgrade CSS logical properties:

```diff
.ant-modal-root {
-- inset: 0;
++ top: 0;
++ right: 0;
++ bottom: 0;
++ left: 0;
}
```

## `@layer`

- Sue Design version: `>=5.17.0`
- MDN：[CSS @layer](https://developer.mozilla.org/en-US/docs/Web/CSS/@layer)
- Browser Compatibility: [caniuse](https://caniuse.com/css-at-rule-layer)
- Minimum Chrome Version Supported: 99
- Default Enabled: No

Sue Design supports configuring `@layer` for unified css priority downgrade since `5.17.0`. After the downgrade, the style of Sue Design will always be lower than the default CSS selector priority, so that users can override the style (please be sure to check the browser compatibility of `@layer`).When enable `layer`, the child element **must** wrap `ConfigProvider` to update the icon-related styles:

```tsx
import { ConfigProvider, StyleProvider } from '@w-sue/design-web-react';

export default () => (
  <StyleProvider layer>
    <ConfigProvider>
      <MyApp />
    </ConfigProvider>
  </StyleProvider>
);
```

`layer` is a boolean. The layer name is `sue`. The subtree must include `ConfigProvider` so icon reset styles join that layer. When `layer` is off, runtime styles stay unlayered.

Sue Design styles will be encapsulated in `@layer` to lower the priority:

```diff
++  @layer sue {
      :where(.css-bAMboO).sue-btn {
        color: #fff;
      }
++  }
```

⚠️ `sue.css` and runtime styles

Published `dist/sue.css` is already wrapped in `@layer sue`. It is a `hashed: false` extract and does not include DatePicker, TimePicker, or Calendar, because the Node ESM extract cannot load `@rc-component/picker`. Runtime CSS-in-JS covers every component. Runtime rules join `@layer sue` only when `StyleProvider layer` is on.

- Runtime only: do not import `sue.css`. Date, time, and calendar components are styled.
- `zeroRuntime: true` plus `sue.css`: runtime injection stops. Those three components have no styles.
- Loading both is not zeroRuntime. Date, time, and calendar styles come only from runtime; every other component is styled twice. Without `StyleProvider layer`, unlayered runtime rules beat `@layer sue`, so the file neither overrides mounted components nor fills that gap. With `layer`, both live in `sue`. Equal specificity follows source order, and non-picker components are still duplicate CSS.

Do not write `@import ".../sue.css" layer(sue)`. That nests a `sue.sue` layer and misses the runtime layer. Declare layer order before any `@layer sue` rule, including styles injected during SSR. The Tailwind setup is below.

## autoPrefixer

- Sue Design version: `>=6.0.0`
- Browser Compatibility: Automatically adds browser prefixes for wider browser support
- Default Enabled: No

Some styles rely on browser prefixes for compatibility. The `autoPrefixer` transformer can automatically add browser prefixes to styles, ensuring they work properly across different browsers.

```tsx | pure
import { autoPrefixTransformer, StyleProvider } from '@sue-design/cssinjs';

export default () => (
  <StyleProvider transformers={[autoPrefixTransformer]}>
    <MyApp />
  </StyleProvider>
);
```

The final transformed styles:

```diff
  .sample-box {
--  user-select: none;
++  -webkit-user-select: none;
++  -moz-user-select: none;
++  -ms-user-select: none;
++  user-select: none;
  }
```

## Rem Adaptation

In responsive web development, there is a need for a convenient and flexible way to achieve page adaptation and responsive design. The `px2remTransformer` transformer can quickly and accurately convert pixel units in style sheets to rem units relative to the root element (HTML tag), enabling the implementation of adaptive and responsive layouts.

```tsx
import { px2remTransformer, StyleProvider } from '@sue-design/cssinjs';

const px2rem = px2remTransformer({
  rootValue: 32, // 32px = 1rem; @default 16
});

export default () => (
  <StyleProvider transformers={[px2rem]}>
    <MyApp />
  </StyleProvider>
);
```

The resulting transformed styles:

```diff
 .px2rem-box {
-  width: 400px;
+  width: 12.5rem;
   background-color: green;
-  font-size: 32px;
+  font-size: 1rem;
   border: 10PX solid #f0f;
 }

 @media only screen and (max-width: 600px) {
   .px2rem-box {
     background-color: red;
-    margin: 10px;
+    margin: 0.3125rem;
   }
 }
```

### Options


| Parameter | Description  | Type | Default |
| --- | --- | --- | --- |
| rootValue | Font size of the root element | `number` | 16 |
| precision | Decimal places for the converted value | `number` | 5 |
| mediaQuery | Whether to convert px in media queries | `boolean` | false |

For more details, please refer to: px2rem.ts#Options

## Shadow DOM Usage

Since `<style />` tag insertion is different from normal DOM in Shadow DOM scenario, you need to use `StyleProvider` of `@sue-design/cssinjs` to configure the `container` property to set the insertion position:

```tsx
import { StyleProvider } from '@sue-design/cssinjs';
import { createRoot } from 'react-dom/client';

const shadowRoot = someEle.attachShadow({ mode: 'open' });
const container = document.createElement('div');
shadowRoot.appendChild(container);
const root = createRoot(container);

root.render(
  <StyleProvider container={shadowRoot}>
    <MyApp />
  </StyleProvider>,
);
```

## Compatible with Third-party Style Libraries

In some cases, you may need Sue Design to coexist with other style libraries, such as `Tailwind CSS`, `Emotion`, `styled-components`, etc. Unlike traditional CSS solutions, these third-party libraries are often not easy to override Sue Design styles by increasing CSS selector priority. You can configure `@layer` for Sue Design to lower its CSS selector weight, and arrange `@layer` order to solve style override problems:

### Sue Design config `@layer`

As mentioned earlier, when using StyleProvider, you must wrap ConfigProvider to update icon-related styles:

```tsx
import { ConfigProvider, StyleProvider } from '@w-sue/design-web-react';

export default () => (
  <StyleProvider layer>
    <ConfigProvider>
      <MyApp />
    </ConfigProvider>
  </StyleProvider>
);
```

### TailwindCSS Arrange `@layer`

Before starting the following configuration, you need to enable [`@layer`](#layer) feature.

#### TailwindCSS v3

In global.css, adjust `@layer` to control the order of style override. Place `tailwind-base` before `sue`:

```less
@layer tailwind-base, sue;

@layer tailwind-base {
  @tailwind base;
}
@tailwind components;
@tailwind utilities;
```

#### TailwindCSS v4

Declare layer order before importing Tailwind. `sue` sits after `base` and before `utilities`, so utilities can override components. This order must appear before any `@layer sue` rule, including runtime styles injected during SSR.

```css
@layer theme, base, reset, sue, components, utilities;

@import "tailwindcss";
@import "@w-sue/design-spec/reset.css" layer(reset);
@import "@w-sue/design-web-react/dist/sue.css";
```

Put `reset.css` in `layer(reset)`. Unlayered reset would beat `@layer sue`. `sue.css` is already inside `@layer sue`; do not add `layer(sue)`. Omit the last import when you are not using the static file.

### reset.css and sue.css

Assign `reset.css` with `layer(reset)`. Do not import `sue.css` with `layer(sue)`.

This ensures that:

- reset.css will not override Sue Design styles that have been lowered via @layer
- `sue.css` and the StyleProvider layer are both `sue`
- Tailwind `utilities` stay after `sue`

### With other CSS-in-JS libraries

After configuring `@layer` for Sue Design, you don't need to do any additional configuration for other CSS-in-JS libraries. Your CSS-in-JS can completely override Sue Design styles.

### SSR Scene

When using SSR, styles are often rendered inline in HTML through `<style />`. At this time, please make sure that the styles with the specified `@layer` priority order are loaded before `@layer` is used.

#### ❌ Wrong

```html
<head>
  <!-- SSR Injection style -->
  <style>
    @layer sue {
      /** ... */
    }
  </style>

  <!-- css file contains @layer xxx, sue; -->
  <link rel="stylesheet" href="/b9a0m0b9o0o3.css" />
  <!-- or write @layer xxx, sue; in html directly -->
  <style>
    @layer xxx, sue;
  </style>
</head>
```

#### ✅ Correct

```html
<head>
  <!-- css file contains @layer xxx, sue; -->
  <link rel="stylesheet" href="/b9a0m0b9o0o3.css" />
  <!-- or write @layer xxx, sue; in html directly -->
  <style>
    @layer xxx, sue;
  </style>

  <!-- SSR Injection style -->
  <style>
    @layer sue {
      /** ... */
    }
  </style>
</head>
```
