# Timeline

## 何时使用 {#when-to-use}

- 当有一系列信息需要按时间排列（升序或降序）时。
- 当需要用时间轴来进行视觉连接时。

## 代码演示 {#examples}

### 基本用法
基本的时间轴。
```vue
<script setup lang="ts">
const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline :items="items" />
</template>
```
### 变体样式
通过 `variant` 设置时间轴的样式。
```vue
<script setup lang="ts">
const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline variant="filled" :items="items" />
</template>
```
### 等待及排序
节点支持 `loading` 属性表示加载，`reverse` 属性用于控制节点排序。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const reverse = ref(false)

function handleClick() {
  reverse.value = !reverse.value
}

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    content: 'Technical testing 2015-09-01',
  },
  {
    loading: true,
    content: 'Recording...',
  },
]
</script>

<template>
  <sue-flex vertical gap="middle" align="flex-start">
    <sue-timeline :reverse="reverse" :items="items" />
    <sue-button type="primary" @click="handleClick">
      Toggle Reverse
    </sue-button>
  </sue-flex>
</template>
```
### 交替展现
内容在时间轴两侧轮流出现。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
    color: 'green',
  },
  {
    icon: () => h(ClockCircleOutlined, { style: { fontSize: '16px' } }),
    content: `Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.`,
  },
  {
    color: 'red',
    content: 'Network problems being solved 2015-09-01',
  },
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined, { style: { fontSize: '16px' } }),
    content: 'Technical testing 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline mode="alternate" :items="items" />
</template>
```
### 水平布局
水平方向的时间线。
```vue
<script setup lang="ts">
const items = [
  {
    content: 'Init',
  },
  {
    content: 'Start',
  },
  {
    content: 'Pending',
  },
  {
    content: 'Complete',
  },
]
</script>

<template>
  <sue-flex vertical>
    <sue-timeline mode="start" orientation="horizontal" :items="items" />
    <sue-divider />
    <sue-timeline mode="right" orientation="horizontal" :items="items" />
    <sue-divider />
    <sue-timeline mode="alternate" orientation="horizontal" :items="items" />
  </sue-flex>
</template>
```
### 自定义时间轴点
可以设置为图标或其他自定义元素。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'
import { h } from 'vue'

const { token } = theme.useToken()

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined, {
      style: {
        fontSize: '20px',
        background: token.value.colorBgContainer,
      },
    }),
    color: 'red',
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline :items="items" />
</template>
```
### SFC 模式
支持sfc的模式
```vue
<script setup lang="ts">
import { ClockCircleFilled } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <sue-timeline>
      <sue-timeline-item>
        测试
      </sue-timeline-item>
      <sue-timeline-item color="red">
        <div class="c-primary">
          测试
        </div>
        <template #icon>
          <ClockCircleFilled />
        </template>
      </sue-timeline-item>
    </sue-timeline>
  </div>
</template>
```
### 另一侧时间轴点
时间轴点可以在另一侧。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined),
    color: 'red',
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline mode="right" :items="items" />
</template>
```
### 标题
使用 `title` 标签单独展示时间。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'start' | 'alternate' | 'end'>('start')

const items = [
  {
    title: '2015-09-01',
    content: 'Create a services',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Solve initial network problems',
  },
  {
    content: 'Technical testing',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Network problems being solved',
  },
]
</script>

<template>
  <div>
    <sue-radio-group v-model:value="mode" :style="{ marginBottom: '20px' }">
      <sue-radio value="start">
        Start
      </sue-radio>
      <sue-radio value="end">
        End
      </sue-radio>
      <sue-radio value="alternate">
        Alternate
      </sue-radio>
    </sue-radio-group>
    <sue-timeline :mode="mode" :items="items" />
  </div>
</template>
```
### 标题占比
使用 `titleSpan` 设置标题占比空间。
```vue
<script lang="ts" setup>
const items = [
  { title: '05:10', content: 'Create a services' },
  { title: '09:03', content: 'Solve initial network problems' },
  { content: 'Technical testing' },
  { title: '11:28', content: 'Network problems being solved' },
]
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 100px
    </sue-editable-text>
    <sue-timeline :items="items" title-span="100px" />
    <sue-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 25%
    </sue-editable-text>
    <sue-timeline :items="items" title-span="25%" />
    <sue-editable-text :level="5" :style="{ margin: 0 }">
      titleSpan = 18, mode = end
    </sue-editable-text>
    <sue-timeline :items="items" :title-span="18" mode="end" />
  </sue-flex>
</template>
```
### 自定义语义化自定义
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Timeline 的[语义化结构](#semantic-dom)样式。
```vue
<script lang="ts" setup>
const classes = {
  root: 'custom-timeline-root',
}

const styles = {
  itemIcon: {
    borderColor: '#1890ff',
  },
}

function stylesFn(info: any) {
  if (info.props.orientation === 'vertical') {
    return {
      root: {
        padding: '10px 6px',
        border: '1px solid #A294F9',
      },
      itemIcon: {
        borderColor: '#A294F9',
      },
    }
  }
  return {}
}

const items = [
  {
    title: '2015-09-01',
    content: 'Create a services site',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Solve initial network problems',
  },
  {
    content: 'Technical testing',
  },
]
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-timeline :items="items" orientation="horizontal" :styles="styles" :classes="classes" />
    <sue-timeline :items="items" orientation="vertical" :styles="stylesFn" :classes="classes" />
  </sue-flex>
</template>

<style scoped>
.custom-timeline-root {
  padding: 8px;
  border-radius: 4px;
}
</style>
```
### 语义化结构
通过语义化结构，可以实现更丰富的定制样式。
```vue
<script lang="ts" setup>
const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
    styles: {
      root: {
        height: '100px',
      },
      rail: {
        borderStyle: 'dashed',
      },
    },
  },
  {
    content: '...for a long time...',
    styles: {
      root: {
        height: '100px',
      },
      rail: {
        borderStyle: 'dashed',
      },
      content: {
        opacity: 0.45,
      },
    },
  },
  {
    content: 'Technical testing 2015-09-01',
  },

  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <sue-timeline :items="items" />
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;SemanticDOM, string&gt; | - | - |
| items | 选项配置 | TimelineItemProps[] | - | - |
| mode | 通过设置 `mode` 可以改变时间轴和内容的相对位置 | `left` \| `alternate` \| `right` | - | - |
| pending | 指定最后一个幽灵节点是否存在或内容，请使用 `item.loading` 代替 | VueNode | false | - |
| pendingDot | 当最后一个幽灵节点存在时，指定其时间图点，请使用 `item.icon` 代替 | VueNode | &lt;LoadingOutlined /&gt; | - |
| reverse | 节点排序 | boolean | false | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;SemanticDOM, CSSProperties&gt; | - | - |
| dotRender | 自定义时间轴点渲染函数 | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - | - |
| labelRender | 自定义时间轴标签渲染函数 | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - | - |
| contentRender | 自定义时间轴内容渲染函数 | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| pending | 指定最后一个幽灵节点是否存在或内容 | () =&gt; VueNode | - |
| pendingDot | 当最后一个幽灵节点存在时，指定其时间图点 | () =&gt; VueNode | - |
| dotRender | 自定义时间轴点渲染函数 | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - |
| labelRender | 自定义时间轴标签渲染函数 | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - |
| contentRender | 自定义时间轴内容渲染函数 | (params: &#123; item: TimelineItemProps, index: number &#125;) =&gt; VueNode | - |

## 类型 {#types}

### TimelineItem

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| color | 指定圆圈颜色 `blue`、`red`、`green`、`gray`，或自定义的色值 | string | `blue` | - |
| dot | 自定义时间轴点 | VueNode | - | - |
| key | 该项的唯一标识 | Key | - | - |
| label | 设置标签 | VueNode | - | - |
| loading | 设置加载状态 | boolean | false | - |
| pending | 是否为待定状态 | boolean | false | - |
| position | 自定义节点位置 | `left` \| `right` | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Timeline"></ComponentTokenTable>
