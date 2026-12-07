# Grid

## When To Use

- Use Grid's `Row` and `Col` for a responsive 24-column layout. See Basic Grid.
- Use gutter, offset, order, and flex alignment to control spacing and ordering. See Grid Gutter, Column offset, Grid sort, Typesetting, and Alignment.
- Use responsive Grid props or `useBreakpoint` when the layout changes across breakpoints. See Responsive, More responsive, Flex Responsive, and useBreakpoint Hook.
- Use Flex for simple one-dimensional alignment without column spans.

## Design concept

<div class="grid-demo">
  <img draggable="false" src="https://gw.alipayobjects.com/zos/bmw-prod/9189c9ef-c601-40dc-9960-c11dbb681888.svg" alt="grid design" />
</div>

In most business situations, Sue Design needs to solve a lot of information storage problems within the design area, so based on 12 Grids System, we divided the design area into 24 sections.

We name the divided area 'box'. We suggest four boxes for horizontal arrangement at most, one at least. Boxes are proportional to the entire screen as shown in the picture above. To ensure a high level of visual comfort, we customize the typography inside of the box based on the box unit.

## Outline

In the grid system, we define the frame outside the information area based on `row` and `column`, to ensure that every area can have stable arrangement.

Following is a brief look at how it works:

- Establish a set of `column` in the horizontal space defined by `row` (abbreviated col).
- Your content elements should be placed directly in the `col`, and only `col` should be placed directly in `row`.
- The column grid system is a value of 1-24 to represent its range spans. For example, three columns of equal width can be created by `<Col span={8} />`.
- If the sum of `col` spans in a `row` are more than 24, then the overflowing `col` as a whole will start a new line arrangement.

Our grid systems base on Flex layout to allow the elements within the parent to be aligned horizontally - left, center, right, wide arrangement, and decentralized arrangement. The Grid system also supports vertical alignment - top aligned, vertically centered, bottom-aligned. You can also define the order of elements by using `order`.

Layout uses a 24 grid layout to define the width of each "box", but does not rigidly adhere to the grid layout.

## Examples

### Basic Grid
From the stack to the horizontal arrangement.

Create a basic grid using a single set of `Row` and `Col`. All `Col` must be placed inside a `Row`.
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
### Grid Gutter
You can use the `gutter` property of `Row` as grid spacing. We recommend `(16 + 8n)px` (`n` stands for natural number).

For responsive spacing, set it as an object like `{ xs: 8, sm: 16, md: 24, lg: 32 }`.

For vertical spacing, use an array `[horizontal, vertical]`.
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
### Column offset
`offset` can set the column to the right side. For example, `offset={4}` shifts the element to the right by four columns.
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
### Grid sort
By using `push` and `pull`, you can easily change column order.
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
### Typesetting
Basic layout.

Child elements are aligned in the parent by `start`, `center`, `end`, `space-between`, `space-around`, and `space-evenly`.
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
### Alignment
Child elements vertically aligned.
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
### Order
To change the element order by `order`.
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
### Flex Stretch
Col provides `flex` to support filling the rest space.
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
### Responsive
Referring to Bootstrap responsive design, here preset seven dimensions: `xs` `sm` `md` `lg` `xl` `xxl` `xxxl`.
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
### Flex Responsive
Support flexible responsive flex ratios, which require CSS Variables support in the browser.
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
### More responsive
`span` `pull` `push` `offset` `order` can be embedded into `xs` `sm` `md` `lg` `xl` `xxl` properties to use, where `xs={6}` equals to `xs={{ span: 6 }}`.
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
### Playground
A simple playground for column count and gutter.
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
Use the `useBreakpoint` hook to build personalized layouts. `xs` only takes effect when the screen matches the minimum width.
```vue
<script setup lang="ts">
import { useBreakpoint } from '@w-sue/design-web-vue'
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

Common props ref：[Common props](/docs/vue/common-props)

### Row

#### Props {#row-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| align | Vertical alignment | `top` \| `middle` \| `bottom` \| `stretch` \| `{[key in 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'xxxl']: 'top' \| 'middle' \| 'bottom' \| 'stretch'}` | `top` | object: 4.24.0 |
| gutter | Spacing between grids, could be a [string CSS units](https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_Values_and_Units) or a object like { xs: 8, sm: 16, md: 24}. Or you can use array to make horizontal and vertical spacing work at the same time `[horizontal, vertical]` | number \| string \| object \| array | 0 | string: 5.28.0 |
| justify | Horizontal arrangement | `start` \| `end` \| `center` \| `space-around` \| `space-between` \| `space-evenly` \| `{[key in 'xs' \| 'sm' \| 'md' \| 'lg' \| 'xl' \| 'xxl' \| 'xxxl']: 'start' \| 'end' \| 'center' \| 'space-around' \| 'space-between' \| 'space-evenly'}` | `start` | object: 4.24.0 |
| wrap | Auto wrap line | boolean | true | 4.8.0 |

### Col

#### Props {#col-props}


| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| flex | Flex layout style | string \| number | - |  |
| offset | The number of cells to offset Col from the left | number | 0 |  |
| order | Raster order | number | 0 |  |
| pull | The number of cells that raster is moved to the left | number | 0 |  |
| push | The number of cells that raster is moved to the right | number | 0 |  |
| span | Raster number of cells to occupy, 0 corresponds to `display: none` | number | none |  |
| xs | `screen < 576px` and also default setting, could be a `span` value or an object containing above props | number \| object | - |  |
| sm | `screen ≥ 576px`, could be a `span` value or an object containing above props | number \| object | - |  |
| md | `screen ≥ 768px`, could be a `span` value or an object containing above props | number \| object | - |  |
| lg | `screen ≥ 992px`, could be a `span` value or an object containing above props | number \| object | - |  |
| xl | `screen ≥ 1200px`, could be a `span` value or an object containing above props | number \| object | - |  |
| xxl | `screen ≥ 1600px`, could be a `span` value or an object containing above props | number \| object | - |  |
| xxxl | `screen ≥ 1920px`, could be a `span` value or an object containing above props | number \| object | - | 1.0.3 |

## Design Token

<ComponentTokenTable component="Grid" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
