# Grid

## 设计理念 {#design-concept}

<div class="grid-demo">
  <img draggable="false" src="https://gw.alipayobjects.com/zos/bmw-prod/9189c9ef-c601-40dc-9960-c11dbb681888.svg" alt="grid design" />
</div>

在多数业务情况下，Antdv Next 需要在设计区域内解决大量信息收纳的问题，因此在 12 栅格系统的基础上，我们将整个设计建议区域按照 24 等分的原则进行划分。

划分之后的信息区块我们称之为『盒子』。建议横向排列的盒子数量最多四个，最少一个。『盒子』在整个屏幕上占比见上图。设计部分基于盒子的单位定制盒子内部的排版规则，以保证视觉层面的舒适感。

## 概述 {#overview}

布局的栅格化系统，我们是基于行（row）和列（col）来定义信息区块的外部框架，以保证页面的每个区域能够稳健地排布起来。下面简单介绍一下它的工作原理：

- 通过 `row` 在水平方向建立一组 `column`（简写 col）。
- 你的内容应当放置于 `col` 内，并且，只有 `col` 可以作为 `row` 的直接元素。
- 栅格系统中的列是指 1 到 24 的值来表示其跨越的范围。例如，三个等宽的列可以使用 `<Col span={8} />` 来创建。
- 如果一个 `row` 中的 `col` 总和超过 24，那么多余的 `col` 会作为一个整体另起一行排列。

我们的栅格化系统基于 Flex 布局，允许子元素在父节点内的水平对齐方式 - 居左、居中、居右、等宽排列、分散排列。子元素与子元素之间，支持顶部对齐、垂直居中对齐、底部对齐的方式。同时，支持使用 order 来定义元素的排列顺序。

布局是基于 24 栅格来定义每一个『盒子』的宽度，但不拘泥于栅格。

## 示例 {#examples}

### 基础栅格
从堆叠到水平排列。

使用一组 `Row` 和 `Col` 创建基础栅格，所有列（Col）必须放在 `Row` 内。
```vue
<template>
  <sue-row>
    <sue-col :span="24">
      col
    </sue-col>
  </sue-row>

  <sue-row>
    <sue-col :span="12">
      col-12
    </sue-col>
    <sue-col :span="12">
      col-12
    </sue-col>
  </sue-row>
  <sue-row>
    <sue-col :span="8">
      col-8
    </sue-col>
    <sue-col :span="8">
      col-8
    </sue-col>
    <sue-col :span="8">
      col-8
    </sue-col>
  </sue-row>
  <sue-row>
    <sue-col :span="6">
      col-6
    </sue-col>
    <sue-col :span="6">
      col-6
    </sue-col>
    <sue-col :span="6">
      col-6
    </sue-col>
    <sue-col :span="6">
      col-6
    </sue-col>
  </sue-row>
</template>
```
### 区块间隔
栅格常常需要和间隔进行配合，你可以使用 `Row` 的 `gutter` 属性，我们推荐使用 `(16 + 8n)px` 作为栅格间隔（n 是自然数）。

如果要支持响应式，可以写成 `{ xs: 8, sm: 16, md: 24, lg: 32 }`。

如果需要垂直间距，可以写成数组形式 `[水平间距, 垂直间距]`。
```vue
<template>
  <sue-divider title-placement="left">
    Horizontal
  </sue-divider>
  <sue-row :gutter="16">
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Responsive
  </sue-divider>
  <sue-row :gutter="{ xs: 8, sm: 16, md: 24, lg: 32 }">
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Vertical
  </sue-divider>
  <sue-row :gutter="[16, 24]">
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
    <sue-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </sue-col>
  </sue-row>
</template>

<style scoped>
.gutter-box {
  padding: 8px 0;
  color: #fff;
  text-align: center;
  background: #0092ff;
}
</style>
```
### 左右偏移
列偏移。

使用 `offset` 可以将列向右侧偏。例如，`offset={4}` 将元素向右侧偏移 4 个列宽。
```vue
<template>
  <sue-row>
    <sue-col :span="8">
      col-8
    </sue-col>
    <sue-col :span="8" :offset="8">
      col-8
    </sue-col>
  </sue-row>
  <sue-row>
    <sue-col :span="6" :offset="6">
      col-6 col-offset-6
    </sue-col>
    <sue-col :span="6" :offset="6">
      col-6 col-offset-6
    </sue-col>
  </sue-row>
  <sue-row>
    <sue-col :span="12" :offset="6">
      col-12 col-offset-6
    </sue-col>
  </sue-row>
</template>
```
### 栅格排序
列排序。

通过使用 `push` 和 `pull` 可以很容易地改变列的顺序。
```vue
<template>
  <sue-row>
    <sue-col :span="18" :push="6">
      col-18 col-push-6
    </sue-col>
    <sue-col :span="6" :pull="18">
      col-6 col-pull-18
    </sue-col>
  </sue-row>
</template>
```
### 排版
布局基础。

子元素根据 `start`、`center`、`end`、`space-between`、`space-around` 和 `space-evenly` 在父节点内进行排版。
```vue
<template>
  <sue-divider title-placement="left">
    sub-element align left
  </sue-divider>
  <sue-row justify="start">
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    sub-element align center
  </sue-divider>
  <sue-row justify="center">
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    sub-element align right
  </sue-divider>
  <sue-row justify="end">
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    sub-element monospaced arrangement
  </sue-divider>
  <sue-row justify="space-between">
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    sub-element align full
  </sue-divider>
  <sue-row justify="space-around">
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    sub-element align evenly
  </sue-divider>
  <sue-row justify="space-evenly">
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
    <sue-col :span="4">
      col-4
    </sue-col>
  </sue-row>
</template>
```
### 对齐
子元素垂直对齐。
```vue
<template>
  <sue-divider title-placement="left">
    Align Top
  </sue-divider>
  <sue-row justify="center" align="top" class="row-demo">
    <sue-col :span="4">
      <div class="demo-box height-100">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-50">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-120">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-80">
        col-4
      </div>
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Align Middle
  </sue-divider>
  <sue-row justify="space-around" align="middle" class="row-demo">
    <sue-col :span="4">
      <div class="demo-box height-100">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-50">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-120">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-80">
        col-4
      </div>
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Align Bottom
  </sue-divider>
  <sue-row justify="space-between" align="bottom" class="row-demo">
    <sue-col :span="4">
      <div class="demo-box height-100">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-50">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-120">
        col-4
      </div>
    </sue-col>
    <sue-col :span="4">
      <div class="demo-box height-80">
        col-4
      </div>
    </sue-col>
  </sue-row>
</template>

<style scoped>
.row-demo {
  padding: 8px 0;
  background: rgba(128, 128, 128, 0.08);
}
.height-50 {
  height: 50px;
  line-height: 50px;
}
.height-80 {
  height: 80px;
  line-height: 80px;
}
.height-100 {
  height: 100px;
  line-height: 100px;
}
.height-120 {
  height: 120px;
  line-height: 120px;
}
</style>
```
### 排序
通过 `order` 来改变元素的排序。
```vue
<template>
  <sue-divider title-placement="left">
    Normal
  </sue-divider>
  <sue-row class="row-demo">
    <sue-col :span="6" :order="4">
      1 col-order-4
    </sue-col>
    <sue-col :span="6" :order="3">
      2 col-order-3
    </sue-col>
    <sue-col :span="6" :order="2">
      3 col-order-2
    </sue-col>
    <sue-col :span="6" :order="1">
      4 col-order-1
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Responsive
  </sue-divider>
  <sue-row class="row-demo">
    <sue-col
      :span="6"
      :xs="{ order: 1 }"
      :sm="{ order: 2 }"
      :md="{ order: 3 }"
      :lg="{ order: 4 }"
    >
      1 col-order-responsive
    </sue-col>
    <sue-col
      :span="6"
      :xs="{ order: 2 }"
      :sm="{ order: 1 }"
      :md="{ order: 4 }"
      :lg="{ order: 3 }"
    >
      2 col-order-responsive
    </sue-col>
    <sue-col
      :span="6"
      :xs="{ order: 3 }"
      :sm="{ order: 4 }"
      :md="{ order: 2 }"
      :lg="{ order: 1 }"
    >
      3 col-order-responsive
    </sue-col>
    <sue-col
      :span="6"
      :xs="{ order: 4 }"
      :sm="{ order: 3 }"
      :md="{ order: 1 }"
      :lg="{ order: 2 }"
    >
      4 col-order-responsive
    </sue-col>
  </sue-row>
</template>

<style scoped>
.row-demo {
  padding: 8px 0;
  text-align: center;
  background: rgba(128, 128, 128, 0.08);
}
</style>
```
### Flex 填充
Col 提供 `flex` 属性以支持填充。
```vue
<template>
  <sue-divider title-placement="left">
    Percentage columns
  </sue-divider>
  <sue-row>
    <sue-col :flex="2" class="flex-col">
      2 / 5
    </sue-col>
    <sue-col :flex="3" class="flex-col">
      3 / 5
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Fill rest
  </sue-divider>
  <sue-row>
    <sue-col flex="100px" class="flex-col">
      100px
    </sue-col>
    <sue-col flex="auto" class="flex-col">
      Fill Rest
    </sue-col>
  </sue-row>

  <sue-divider title-placement="left">
    Raw flex style
  </sue-divider>
  <sue-row>
    <sue-col flex="1 1 200px" class="flex-col">
      1 1 200px
    </sue-col>
    <sue-col flex="0 1 300px" class="flex-col">
      0 1 300px
    </sue-col>
  </sue-row>

  <sue-row :wrap="false">
    <sue-col flex="none" class="flex-col">
      <div class="flex-none">
        none
      </div>
    </sue-col>
    <sue-col flex="auto" class="flex-col">
      auto with no-wrap
    </sue-col>
  </sue-row>
</template>

<style scoped>
.flex-col {
  padding: 8px 0;
  color: #fff;
  text-align: center;
  background: #0092ff;
}
.flex-none {
  padding: 0 16px;
}
</style>
```
### 响应式布局
参照 Bootstrap 的 [响应式设计](http://getbootstrap.com/css/#grid-media-queries)，预设七个响应尺寸：`xs` `sm` `md` `lg` `xl` `xxl` `xxxl`。
```vue
<template>
  <sue-row>
    <sue-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10">
      Col
    </sue-col>
    <sue-col :xs="20" :sm="16" :md="12" :lg="8" :xl="4">
      Col
    </sue-col>
    <sue-col :xs="2" :sm="4" :md="6" :lg="8" :xl="10">
      Col
    </sue-col>
  </sue-row>
</template>
```
### Flex 响应式布局
支持更灵活的响应式下的任意 flex 比例，该功能需要浏览器支持 CSS Variables。
```vue
<script setup lang="ts">
const columns = Array.from({ length: 10 }, (_, index) => index)
</script>

<template>
  <sue-row>
    <sue-col
      v-for="index in columns"
      :key="`col-${index}`"
      :xs="{ flex: '100%' }"
      :sm="{ flex: '50%' }"
      :md="{ flex: '40%' }"
      :lg="{ flex: '20%' }"
      :xl="{ flex: '10%' }"
      class="flex-col"
    >
      Col
    </sue-col>
  </sue-row>
</template>

<style scoped>
.flex-col {
  padding: 8px 0;
  color: #fff;
  text-align: center;
  background: #0092ff;
}
</style>
```
### 其他属性的响应式
`span` `pull` `push` `offset` `order` 属性可以通过内嵌到 `xs` `sm` `md` `lg` `xl` `xxl` 属性中来使用。

其中 `xs={6}` 相当于 `xs={{ span: 6 }}`。
```vue
<template>
  <sue-row>
    <sue-col :xs="{ span: 5, offset: 1 }" :lg="{ span: 6, offset: 2 }">
      Col
    </sue-col>
    <sue-col :xs="{ span: 11, offset: 1 }" :lg="{ span: 6, offset: 2 }">
      Col
    </sue-col>
    <sue-col :xs="{ span: 5, offset: 1 }" :lg="{ span: 6, offset: 2 }">
      Col
    </sue-col>
  </sue-row>
</template>
```
### 栅格配置器
可以简单配置几种等分栅格和间距。
```vue
<script setup lang="ts">
import { computed, ref } from 'vue'

const gutterValues = [8, 16, 24, 32, 40, 48]
const vGutterValues = [8, 16, 24, 32, 40, 48]
const colCountValues = [2, 3, 4, 6, 8, 12]

const gutterKey = ref(1)
const vGutterKey = ref(1)
const colCountKey = ref(2)

const gutterMarks = gutterValues.reduce<Record<number, number>>((acc, value, index) => {
  acc[index] = value
  return acc
}, {})
const vGutterMarks = vGutterValues.reduce<Record<number, number>>((acc, value, index) => {
  acc[index] = value
  return acc
}, {})
const colCountMarks = colCountValues.reduce<Record<number, number>>((acc, value, index) => {
  acc[index] = value
  return acc
}, {})

const gutterValue = computed(() => gutterValues[gutterKey.value])
const vGutterValue = computed(() => vGutterValues[vGutterKey.value])
const colCount = computed(() => colCountValues[colCountKey.value])
const colSpan = computed(() => 24 / colCount.value!)

const formatGutter = (value?: number) => gutterValues[value ?? 0]
const formatVGutter = (value?: number) => vGutterValues[value ?? 0]
const formatColCount = (value?: number) => colCountValues[value ?? 0]

const colSnippet = computed(() => {
  return Array.from({ length: colCount.value! })
    .map(() => `  <sue-col :span="${colSpan.value}"><div>Column</div></sue-col>`)
    .join('\n')
})

const rowCode = computed(() => {
  return `<sue-row :gutter="[${gutterValue.value}, ${vGutterValue.value}]">\n${colSnippet.value}\n${colSnippet.value}\n</sue-row>`
})

const rowCodeSingle = computed(() => {
  return `<sue-row :gutter="[${gutterValue.value}, ${vGutterValue.value}]">\n${colSnippet.value}\n</sue-row>`
})
</script>

<template>
  <div class="grid-playground">
    <span>Horizontal Gutter (px):</span>
    <div class="slider-wrap">
      <sue-slider
        v-model:value="gutterKey"
        :min="0"
        :max="gutterValues.length - 1"
        :marks="gutterMarks"
        :step="null"
        :tooltip="{ formatter: formatGutter }"
      />
    </div>

    <span>Vertical Gutter (px):</span>
    <div class="slider-wrap">
      <sue-slider
        v-model:value="vGutterKey"
        :min="0"
        :max="vGutterValues.length - 1"
        :marks="vGutterMarks"
        :step="null"
        :tooltip="{ formatter: formatVGutter }"
      />
    </div>

    <span>Column Count:</span>
    <div class="slider-wrap slider-wrap-bottom">
      <sue-slider
        v-model:value="colCountKey"
        :min="0"
        :max="colCountValues.length - 1"
        :marks="colCountMarks"
        :step="null"
        :tooltip="{ formatter: formatColCount }"
      />
    </div>

    <sue-row :gutter="[gutterValue, vGutterValue]">
      <template v-for="_index in colCount" :key="`row-a-${_index}`">
        <sue-col :span="colSpan">
          <div>Column</div>
        </sue-col>
      </template>
      <template v-for="_index in colCount" :key="`row-b-${_index}`">
        <sue-col :span="colSpan">
          <div>Column</div>
        </sue-col>
      </template>
    </sue-row>

    <div class="row-label">
      Another Row:
    </div>
    <sue-row :gutter="[gutterValue, vGutterValue]">
      <template v-for="_index in colCount" :key="`row-c-${_index}`">
        <sue-col :span="colSpan">
          <div>Column</div>
        </sue-col>
      </template>
    </sue-row>

    <pre class="demo-code">{{ rowCode }}</pre>
    <pre class="demo-code">{{ rowCodeSingle }}</pre>
  </div>
</template>

<style scoped>
.grid-playground {
  display: flex;
  flex-direction: column;
  gap: 8px;
}
.slider-wrap {
  width: 50%;
}
.slider-wrap-bottom {
  margin-bottom: 48px;
}
.row-label {
  margin-top: 8px;
}
.grid-playground div .sue-col {
  padding: 0;
  background: transparent !important;
  border: 0;
}
.grid-playground .sue-col > div {
  height: 120px;
  font-size: 14px;
  line-height: 120px;
  text-align: center;
  background: #0092ff;
  border-radius: 4px;
}
.grid-playground pre {
  padding: 8px 16px;
  font-size: 14px;
  background: #f9f9f9;
  border-radius: 6px;
}
.grid-playground pre.demo-code {
  direction: ltr;
}
</style>
```
### useBreakpoint Hook
使用 `useBreakpoint` Hook 实现个性化布局，其中 `xs` 仅当满足最小宽度时生效。
```vue
<script setup lang="ts">
import { useBreakpoint } from '@sue/design-web-vue'
import { computed } from 'vue'

const screens = useBreakpoint()
const screenKeys = computed(() => Object.entries(screens.value ?? {}).filter(screen => !!screen[1]))
</script>

<template>
  Current break point:
  <div class="gap-2 inline-flex">
    <template v-for="item in screenKeys" :key="item[0]">
      <sue-tag color="blue">
        {{ item[0] }}
      </sue-tag>
    </template>
  </div>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Row

#### 属性 {#row-props}


| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| align | 垂直对齐方式 | `top` \| `middle` \| `bottom` \| `stretch` \| `{[key in 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'xxxl']: 'top' \| 'middle' \| 'bottom' \| 'stretch'}` | `top` | |
| gutter | 栅格间隔，可以写成[字符串CSS单位](https://developer.mozilla.org/zh-CN/docs/Web/CSS/CSS_Values_and_Units)或支持响应式的对象写法来设置水平间隔 { xs: 8, sm: 16, md: 24}。或者使用数组形式同时设置 `[水平间距, 垂直间距]` | number \| string \| object \| array | 0 |  |
| justify | 水平排列方式 | `start` \| `end` \| `center` \| `space-around` \| `space-between` \| `space-evenly` \| `{[key in 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'xxxl']: 'start' \| 'end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'}` | `start` |  |
| wrap | 是否自动换行 | boolean | true | |

### Col

#### 属性 {#col-props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| flex | flex 布局属性 | string \| number | - |  |
| offset | 栅格左侧的间隔格数，间隔内不可以有栅格 | number | 0 |  |
| order | 栅格顺序 | number | 0 |  |
| pull | 栅格向左移动格数 | number | 0 |  |
| push | 栅格向右移动格数 | number | 0 |  |
| span | 栅格占位格数，为 0 时相当于 `display: none` | number | - |  |
| xs | `窗口宽度 < 576px` 响应式栅格，可为栅格数或一个包含其他属性的对象 | number \| object | - |  |
| sm | `窗口宽度 ≥ 576px` 响应式栅格，可为栅格数或一个包含其他属性的对象 | number \| object | - |  |
| md | `窗口宽度 ≥ 768px` 响应式栅格，可为栅格数或一个包含其他属性的对象 | number \| object | - |  |
| lg | `窗口宽度 ≥ 992px` 响应式栅格，可为栅格数或一个包含其他属性的对象 | number \| object | - |  |
| xl | `窗口宽度 ≥ 1200px` 响应式栅格，可为栅格数或一个包含其他属性的对象 | number \| object | - |  |
| xxl | `窗口宽度 ≥ 1600px` 响应式栅格，可为栅格数或一个包含其他属性的对象 | number \| object | - |  |
| xxxl | `窗口宽度 ≥ 1920px` 响应式栈格，可为栈格数或一个包含其他属性的对象 | number \| object | - | 1.0.3 |

## 主题变量（Design Token）

<ComponentTokenTable component="Grid" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
