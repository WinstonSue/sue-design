# Collapse

## 何时使用 {#when-to-use}

- 对复杂区域进行分组和隐藏，保持页面的整洁。
- `手风琴` 是一种特殊的折叠面板，只允许单个内容区域展开。

## 示例 {#examples}

### 折叠面板
可以同时展开多个面板，这个例子默认展开了第一个。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]

function onChange(key: string[]) {
  console.log(key)
}
</script>

<template>
  <sue-collapse :items="items" :default-active-key="['1']" @change="onChange" />
</template>
```
### 面板尺寸
折叠面板有大、中、小三种尺寸。

通过设置 `size` 为 `large` `small` 分别把折叠面板设为大、小尺寸。若不设置 `size`，则尺寸默认为中。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const mediumItems = [
  {
    key: '1',
    label: 'This is medium size panel header',
    content: h('p', text),
  },
]

const smallItems = [
  {
    key: '1',
    label: 'This is small size panel header',
    content: h('p', text),
  },
]

const largeItems = [
  {
    key: '1',
    label: 'This is large size panel header',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-divider title-placement="start">
    Medium Size
  </sue-divider>
  <sue-collapse :items="mediumItems" />
  <sue-divider title-placement="start">
    Small Size
  </sue-divider>
  <sue-collapse size="small" :items="smallItems" />
  <sue-divider title-placement="start">
    Large Size
  </sue-divider>
  <sue-collapse size="large" :items="largeItems" />
</template>
```
### 手风琴
手风琴模式，始终只有一个面板处在激活状态。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-collapse accordion :items="items" />
</template>
```
### 面板嵌套
嵌套折叠面板。
```vue
<script setup lang="ts">
import { Collapse } from '@sue/design-web-vue'
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const itemsNest = [
  {
    key: '1',
    label: 'This is panel nest panel',
    content: h('p', text),
  },
]

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h(Collapse, { defaultActiveKey: ['1'], items: itemsNest }),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]

function onChange(key: string[]) {
  console.log(key)
}
</script>

<template>
  <sue-collapse :items="items" @change="onChange" />
</template>
```
### 简洁风格
一套没有边框的简洁样式。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.'

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', { style: { paddingInlineStart: '24px' } }, text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', { style: { paddingInlineStart: '24px' } }, text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', { style: { paddingInlineStart: '24px' } }, text),
  },
]
</script>

<template>
  <sue-collapse :items="items" :bordered="false" :default-active-key="['1']" />
</template>
```
### 自定义面板
自定义各个面板的背景色、圆角、边距和图标。
```vue
<script setup lang="ts">
import { ChevronRight } from '@lucide/vue'
import type { CollapseProps } from '@sue/design-web-vue'
import type { CSSProperties } from 'vue'
import { ChevronRight } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { computed, h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const { token } = theme.useToken()

const panelStyle = computed<CSSProperties>(() => ({
  marginBottom: '24px',
  background: token.colorFillAlter,
  borderRadius: token.borderRadiusLG,
  border: 'none',
}))

const items = computed(() => [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
    style: panelStyle.value,
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
    style: panelStyle.value,
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
    style: panelStyle.value,
  },
])

const expandIcon: CollapseProps['expandIcon'] = (panelProps) => {
  return h(ChevronRight, { rotate: panelProps.isActive ? 90 : 0 })
}
</script>

<template>
  <sue-collapse
    :items="items"
    :bordered="false"
    :default-active-key="['1']"
    :expand-icon="expandIcon"
    :style="{ background: token.colorBgContainer }"
  />
</template>
```
### 标签模式
支持使用 `sue-collapse-panel` 标签编写 SFC 模式。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const activeKeys = ref(['1'])
</script>

<template>
  <sue-collapse v-model:active-key="activeKeys">
    <sue-collapse-panel key="1" header="This is panel header 1">
      <p>
        A dog is a type of domesticated animal. Known for its loyalty and faithfulness.
      </p>
    </sue-collapse-panel>
    <sue-collapse-panel key="2">
      <template #header>
        <span>This is panel header 2</span>
      </template>
      <template #extra>
        <sue-tag color="blue">
          Extra
        </sue-tag>
      </template>
      <p>
        It can be found as a welcome guest in many households across the world.
      </p>
    </sue-collapse-panel>
  </sue-collapse>
</template>
```
### 隐藏箭头
你可以通过 `showArrow=false` 隐藏折叠面板的箭头图标。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header with arrow icon',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header with no arrow icon',
    content: h('p', text),
    showArrow: false,
  },
]

function onChange(key: string[]) {
  console.log(key)
}
</script>

<template>
  <sue-collapse :items="items" :default-active-key="['1']" @change="onChange" />
</template>
```
### 额外节点
自定义渲染每个面板右上角的内容。
```vue
<script setup lang="ts">
import { Settings } from '@lucide/vue'
import type { CollapseProps } from '@sue/design-web-vue'

import { h, ref } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const expandIconPlacement = ref<CollapseProps['expandIconPlacement']>('start')

const placementOptions = [
  { label: 'start', value: 'start' },
  { label: 'end', value: 'end' },
]

function onChange(key: string[]) {
  console.log(key)
}

function genExtra() {
  return h(Settings, {
    onClick: (event: Event) => {
      event.stopPropagation()
    },
  })
}

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('div', text),
    extra: genExtra(),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('div', text),
    extra: genExtra(),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('div', text),
    extra: genExtra(),
  },
]
</script>

<template>
  <sue-collapse
    :items="items"
    :default-active-key="['1']"
    :expand-icon-placement="expandIconPlacement"
    @change="onChange"
  />
  <br>
  <span>Expand Icon Placement: </span>
  <sue-select v-model:value="expandIconPlacement" style="margin: 0 8px" :options="placementOptions" />
</template>
```
### 幽灵折叠面板
将折叠面板的背景变成透明。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: h('p', text),
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: h('p', text),
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-collapse :items="items" ghost :default-active-key="['1']" />
</template>
```
### 可折叠触发区域
通过 `collapsible` 属性，可以设置面板的可折叠触发区域。
```vue
<script setup lang="ts">
import { h } from 'vue'

const text = `
  A dog is a type of domesticated animal.
  Known for its loyalty and faithfulness,
  it can be found as a welcome guest in many households across the world.
`

const headerItems = [
  {
    key: '1',
    label: 'This panel can be collapsed by clicking text or icon',
    content: h('p', text),
  },
]

const iconItems = [
  {
    key: '1',
    label: 'This panel can only be collapsed by clicking icon',
    content: h('p', text),
  },
]

const disabledItems = [
  {
    key: '1',
    label: 'This panel can\'t be collapsed',
    content: h('p', text),
  },
]
</script>

<template>
  <sue-space direction="vertical" size="large" style="width: 100%">
    <sue-collapse
      collapsible="header"
      :default-active-key="['1']"
      :items="headerItems"
    />
    <sue-collapse
      collapsible="icon"
      :default-active-key="['1']"
      :items="iconItems"
    />
    <sue-collapse
      collapsible="disabled"
      :items="disabledItems"
    />
  </sue-space>
</template>
```
### 自定义语义结构样式
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Collapse 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { CollapseProps } from '@sue/design-web-vue'
import { h } from 'vue'

const text
  = 'A dog is a type of domesticated animal. Known for its loyalty and faithfulness, it can be found as a welcome guest in many households across the world.'

const element = h('p', text)

const items = [
  {
    key: '1',
    label: 'This is panel header 1',
    content: element,
  },
  {
    key: '2',
    label: 'This is panel header 2',
    content: element,
  },
  {
    key: '3',
    label: 'This is panel header 3',
    content: element,
  },
]

const classes: CollapseProps['classes'] = {
  root: 'demo-collapse-root',
}

const stylesObject: CollapseProps['styles'] = {
  root: {
    backgroundColor: '#fafafa',
    border: '1px solid #e0e0e0',
    borderRadius: '8px',
  },
  header: {
    backgroundColor: '#f0f0f0',
    padding: '12px 16px',
    color: '#141414',
  },
}

const stylesFn: CollapseProps['styles'] = (info) => {
  if (info?.props?.size === 'large') {
    return {
      root: {
        backgroundColor: '#fff',
        border: '1px solid #696FC7',
        borderRadius: '8px',
      },
      header: {
        backgroundColor: '#F5EFFF',
        padding: '12px 16px',
        color: '#141414',
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-collapse :items="items" :classes="classes" :styles="stylesObject" :default-active-key="['1']" />
    <sue-collapse :items="items" :classes="classes" :styles="stylesFn" size="large" :default-active-key="['2']" />
  </sue-flex>
</template>

<style>
.demo-collapse-root {
  border-radius: 8px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)
### Collapse

#### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| activeKey | 当前激活 tab 面板的 key | Array&lt;string \| number&gt; \| string \| number | 手风琴模式下为第一个元素 | - |
| defaultActiveKey | 初始化选中面板的 key | Array&lt;string \| number&gt; \| string \| number | - | - |
| accordion | 手风琴模式 | boolean | false | - |
| destroyOnHidden | 销毁折叠隐藏的面板 | boolean | false | - |
| rootClass | 根节点 class | string | - | - |
| bordered | 带边框风格的折叠面板 | boolean | true | - |
| expandIcon | 自定义切换图标 | (panelProps: PanelProps) =&gt; any | - | - |
| expandIconPlacement | 设置图标位置 | ExpandIconPlacement | `start` | - |
| ghost | 使折叠面板透明且无边框 | boolean | false | - |
| size | 设置折叠面板大小 | SizeType | `medium` | - |
| collapsible | 所有子面板是否可折叠或指定可折叠触发区域 | CollapsibleType | - | - |
| labelRender | 自定义渲染label | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - | - |
| contentRender | 自定义渲染内容 | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | CollapseClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | CollapseStylesType | - | - |
| items | 折叠项目内容 | CollapseItemType[] | - | - |

#### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 切换面板的回调 | (key: string[]) =&gt; void | - |

#### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| expandIcon | 自定义切换图标 | (panelProps: PanelProps) =&gt; any | - |
| labelRender | - | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - |
| contentRender | - | (params: &#123; item: CollapseItemType, index: number &#125;) =&gt; any | - |

### CollapsePanel {#collapsepanel}

#### 属性 {#collapsepanel-props}


| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| collapsible | 是否可折叠或指定可折叠触发区域 | `header` \| `icon` \| `disabled` | - | - |
| forceRender | 被隐藏时是否渲染 body 区域 DOM 结构 | boolean | false |  |
| key | 对应 activeKey | string \| number | - |  |
| showArrow | 是否展示当前面板上的箭头（为 false 时，collapsible 不能设为 icon） | boolean | true |  |

#### 插槽 {#collapsepanel-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| header | 面板标题 | VueNode | - |
| extra | 自定义渲染每个面板右上角的内容 | VueNode | - |

## 类型 {#types}

### ItemType {#itemtype}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 语义化结构 class | [`Record<header \| body, string>`](#semantic-dom) | - | - |
| collapsible | 是否可折叠或指定可折叠触发区域 | `header` \| `icon` \| `disabled` | - |  |
| extra | 自定义渲染每个面板右上角的内容 | VueNode | - |  |
| forceRender | 被隐藏时是否渲染 body 区域 DOM 结构 | boolean | false |  |
| key | 对应 activeKey | string \| number | - |  |
| label | 面板标题 | VueNode | - | - |
| showArrow | 是否展示当前面板上的箭头（为 false 时，collapsible 不能设为 icon） | boolean | true |  |
| styles | 语义化结构 style | [`Record<header \| body, CSSProperties>`](#semantic-dom) | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Collapse"></ComponentTokenTable>
