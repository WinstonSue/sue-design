# Divider

## When To Use

- Divide sections of an article.
- Divide inline text and links such as the operation column of table.

## Examples

### Horizontal
Divider is horizontal by default. You can add text within Divider.
```vue
<template>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider />
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider dashed />
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
</template>
```
### Divider with title
Divider with inner text, use `title-placement` to align it.
```vue
<template>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider>Text</sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider title-placement="left">
    Left Text
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider title-placement="right">
    Right Text
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider title-placement="left" :styles="{ content: { margin: '0px' } }">
    Left Text margin with 0
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider title-placement="right" :styles="{ content: { margin: '0 50px' } }">
    Right Text margin with 50px
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
</template>
```
### Vertical
Use `orientation="vertical"` make it vertical.
```vue
<template>
  Text
  <sue-divider orientation="vertical" />
  <a href="#">Link</a>
  <sue-divider orientation="vertical" />
  <a href="#">Link</a>
</template>
```
### Text without heading style
You can use `plain` prop to set a lighter style of text.
```vue
<template>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider plain>
    Text
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider title-placement="left" plain>
    Left Text
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider title-placement="right" plain>
    Right Text
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
</template>
```
### Variant
You can use `variant` to set the style of Divider, options are `solid`, `dashed` and `dotted`.
```vue
<template>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider style="border-color:#7cb305">
    Solid
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider variant="dotted" style="border-color:#7cb305">
    Dotted
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider variant="dashed" style="border-color:#7cb305" dashed>
    Dashed
  </sue-divider>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
</template>
```
### Set the spacing size of the divider
Control the size of divider by `size`, only works for horizontal layout.
```vue
<template>
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider size="small" />
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider size="medium" />
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
  <sue-divider size="large" />
  <p>
    Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
    probare, quae sunt a te dicta? Refert tamen, quo modo.
  </p>
</template>
```
### Style Customization
Customize the style of the divider.
```vue
<template>
  <sue-divider :style="{ borderWidth: '2px', borderColor: '#7cb305' }" />
  <sue-divider :style="{ borderColor: '#7cb305' }" dashed />
  <sue-divider :style="{ borderColor: '#7cb305' }" dashed>
    Text
  </sue-divider>
  <sue-divider type="vertical" :style="{ height: '60px', borderColor: '#7cb305' }" />
  <sue-divider type="vertical" :style="{ height: '60px', borderColor: '#7cb305' }" dashed />

  <div :style="{ display: 'flex', flexDirection: 'column', height: '50px', boxShadow: '0 0 1px red' }">
    <sue-divider :style="{ background: 'rgba(0,255,0,0.05)' }" title-placement="left">
      Text
    </sue-divider>
  </div>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of divider by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { DividerProps } from '@w-sue/design-web-vue'

const classesObject: DividerProps['classes'] = {
  root: 'demo-divider-root',
  content: 'demo-divider-content',
  rail: 'demo-divider-rail',
}

const classesFn: DividerProps['classes'] = (info) => {
  if (info?.props?.titlePlacement === 'start') {
    return {
      root: 'demo-divider-root--start',
    }
  }
  return {
    root: 'demo-divider-root--default',
  }
}

const stylesObject: DividerProps['styles'] = {
  root: { borderWidth: '2px', borderStyle: 'dashed' },
  content: { fontStyle: 'italic' },
  rail: { opacity: 0.85 },
}

const stylesFn: DividerProps['styles'] = (info) => {
  if (info?.props?.size === 'small') {
    return {
      root: { opacity: 0.6, cursor: 'default' },
    }
  }
  return {
    root: { backgroundColor: '#fafafa', borderColor: '#d9d9d9' },
  }
}
</script>

<template>
  <div>
    <sue-divider :classes="classesObject">
      classes Object
    </sue-divider>
    <sue-divider title-placement="start" :classes="classesFn">
      classes Function
    </sue-divider>
    <sue-divider :styles="stylesObject">
      styles Object
    </sue-divider>
    <sue-divider size="small" :styles="stylesFn">
      styles Function
    </sue-divider>
  </div>
</template>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default |
| --- | --- | --- | --- |
| dashed | Whether line is dashed | boolean | false |
| orientation | Whether line is horizontal or vertical | `horizontal` \| `vertical` | `horizontal` |
| plain | Divider text show as plain style | boolean | true |
| size | The size of divider. Only valid for horizontal layout | `small` \| `medium` \| `large` | - |
| titlePlacement | The position of title inside divider | `start` \| `end` \| `center` | `center` |
| variant | Whether line is dashed, dotted or solid | `dashed` \| `dotted` \| `solid` | `solid` |
| vertical | Orientation, Simultaneously configure with `orientation` and prioritize `orientation` | boolean | false |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Divider" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
