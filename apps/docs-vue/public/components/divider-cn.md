# Divider

## 何时使用 {#when-to-use}

- 对不同章节的文本段落进行分割。
- 对行内文字/链接进行分割，例如表格的操作列。

## 代码演示 {#examples}

### 水平分割线
默认为水平分割线，可在中间加入文字。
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
### 带文字的分割线
分割线中带有文字，可以用 `title-placement` 指定文字位置。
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
### 垂直分割线
使用 `orientation="vertical"` 设置为行内的垂直分割线。
```vue
<template>
  Text
  <sue-divider orientation="vertical" />
  <a href="#">Link</a>
  <sue-divider orientation="vertical" />
  <a href="#">Link</a>
</template>
```
### 分割文字使用正文样式
使用 `plain` 可以设置为更轻量的分割文字样式。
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
### 变体
通过 `variant` 设置分割线的样式,可选 `solid`、`dashed` 和 `dotted`。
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
### 设置分割线的间距大小
通过 `size` 控制分割线的间距大小，仅对水平分割线有效。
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
### 样式自定义
自定义分割线的样式。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义分割线的[语义化结构](#semantic-dom)样式。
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

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 参数 | 说明 | 类型 | 默认值 |
| --- | --- | --- | --- |
| dashed | 是否虚线 | boolean | false |
| orientation | 水平或垂直类型 | `horizontal` \| `vertical` | `horizontal` |
| plain | 文字是否显示为普通正文样式 | boolean | false |
| size | 间距大小，仅对水平布局有效 | `small` \| `medium` \| `large` | - |
| titlePlacement | 分割线标题的位置 | `start` \| `end` \| `center` | `center` |
| variant | 分割线是虚线、点线还是实线 | `dashed` \| `dotted` \| `solid` | `solid` |
| vertical | 是否垂直，和 orientation 同时配置以 orientation 优先 | boolean | false |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - |

## 语义化 DOM 结构 {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="Divider" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
