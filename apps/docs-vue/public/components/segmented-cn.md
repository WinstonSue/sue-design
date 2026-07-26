# Segmented

## 何时使用 {#when-to-use}

- 用于展示多个选项并允许用户选择其中单个选项；
- 当切换选中选项时，关联区域的内容会发生变化

## 代码演示 {#examples}

### 基本
最简单的用法。
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Daily')
</script>

<template>
  <sue-segmented v-model:value="value" :options="['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']" @change="(value) => console.log(value)" />
</template>
```
### 垂直方向
垂直方向。
```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'

const iconObj: Record<string, any> = {
  List: BarsOutlined,
  Kanban: AppstoreOutlined,
}
</script>

<template>
  <sue-segmented
    orientation="vertical"
    :options="[
      { value: 'List' },
      { value: 'Kanban' },
    ]"
  >
    <template #iconRender="{ value }">
      <component :is="iconObj[value]" v-if="iconObj[value]" />
    </template>
  </sue-segmented>
</template>
```
### block 分段选择器
`block` 属性使其适合父元素宽度。
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive([123, 456, 'longtext-longtext-longtext-longtext'])
const value = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" block :options="data" />
</template>
```
### 胶囊形状
胶囊型的 Segmented。
```vue
<script setup lang="ts">
import { MoonOutlined, SunOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const size = shallowRef<any>('medium')
const iconObj: Record<string, any> = {
  light: SunOutlined,
  dark: MoonOutlined,
}
</script>

<template>
  <sue-flex gap="small" align="flex-start" vertical>
    <sue-segmented v-model:value="size" :options="['small', 'medium', 'large']" />
    <sue-segmented :options="[{ value: 'light' }, { value: 'dark' }]" :size="size" shape="round">
      <template #iconRender="{ value }">
        <component :is="iconObj[value]" v-if="iconObj[value]" />
      </template>
    </sue-segmented>
  </sue-flex>
</template>
```
### 自定义渲染
自定义渲染每一个 Segmented Item。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const spring = ref('spring')
</script>

<template>
  <sue-segmented
    :options="[
      {
        value: 'user1',
        tooltip: { title: 'hello user1', color: 'gold' },
      },
      {
        value: 'user2',
        tooltip: { title: 'hello user2', color: 'magenta' },
      },
      {
        value: 'user3',
        tooltip: { title: 'hello user3', color: 'geekblue' },
      },
    ]"
  >
    <template #labelRender="{ value }">
      <template v-if="value === 'user1'">
        <div style="padding: 4px">
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          <div>User 1</div>
        </div>
      </template>
      <template v-else-if="value === 'user2'">
        <div style="padding: 4px">
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          <div>User 2</div>
        </div>
      </template>
      <template v-else-if="value === 'user3'">
        <div style="padding: 4px">
          <sue-avatar src="https://api.dicebear.com/7.x/miniavs/svg?seed=8" />
          <div>User 3</div>
        </div>
      </template>
    </template>
  </sue-segmented>
  <br>
  <br>
  <sue-segmented
    v-model:value="spring"
    :options="[
      {
        value: 'spring',
      },
      {
        value: 'summer',
      },
      {
        value: 'autumn',
      },
      {
        value: 'winter',
      },
    ]"
  >
    <template #labelRender="{ value }">
      <template v-if="value === 'spring'">
        <div style="padding: 4px">
          <div>Spring</div>
          <div>Jan-Mar</div>
        </div>
      </template>
      <template v-else-if="value === 'summer'">
        <div style="padding: 4px">
          <div>Summer</div>
          <div>Apr-Jun</div>
        </div>
      </template>
      <template v-else-if="value === 'autumn'">
        <div style="padding: 4px">
          <div>Autumn</div>
          <div>Jul-Sept</div>
        </div>
      </template>
      <template v-else-if="value === 'winter'">
        <div style="padding: 4px">
          <div>Winter</div>
          <div>Oct-Dec</div>
        </div>
      </template>
    </template>
  </sue-segmented>
</template>
```
### 动态数据
动态加载数据。
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Daily', 'Weekly', 'Monthly'])
const isDisabled = ref(false)
function loadMore() {
  data.push(...['Quarterly', 'Yearly'])
  isDisabled.value = true
};
const value = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" :options="data" />
  <br>
  <br>
  <sue-button type="primary" :disabled="isDisabled" @click="loadMore">
    Load More
  </sue-button>
</template>
```
### 不可用
Segmented 不可用。
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Map', 'Transit', 'Satellite'])
const data2 = reactive([
  'Daily',
  { label: 'Weekly', value: 'Weekly', disabled: true },
  'Monthly',
  { label: 'Quarterly', value: 'Quarterly', disabled: true },
  'Yearly',
])
const value = ref(data[0])
const value2 = ref('Daily')
</script>

<template>
  <div>
    <sue-segmented v-model:value="value" disabled :options="data" />
    <br>
    <br>
    <sue-segmented v-model:value="value2" :options="data2" />
  </div>
</template>
```
### 三种大小
我们为 <Segmented /> 组件定义了三种尺寸（大、中、小），高度分别为 40px、32px 和 24px。
```vue
<script lang="ts" setup>
import { reactive, ref } from 'vue'

const data = reactive(['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly'])
const value = ref(data[0])
const value2 = ref(data[0])
const value3 = ref(data[0])
</script>

<template>
  <sue-segmented v-model:value="value" :options="data" size="large" />
  <br>
  <br>
  <sue-segmented v-model:value="value2" :options="data" />
  <br>
  <br>
  <sue-segmented v-model:value="value3" :options="data" size="small" />
</template>
```
### 设置图标
给 Segmented Item 设置 Icon。
```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const options = [
  { label: 'List', value: 'List', icon: h(BarsOutlined) },
  { label: 'Kanban', value: 'Kanban', icon: h(AppstoreOutlined) },
]

const options2 = [
  { label: 'List', value: 'List' },
  { label: 'Kanban', value: 'Kanban' },
]
</script>

<template>
  <sue-segmented :options="options" />
  <br>
  <br>
  <sue-segmented :options="options2">
    <template #iconRender="{ value }">
      <template v-if="value === 'List'">
        <BarsOutlined />
      </template>
      <template v-else-if="value === 'Kanban'">
        <AppstoreOutlined />
      </template>
    </template>
  </sue-segmented>
</template>
```
### 只设置图标
在 Segmented Item 选项中只设置 Icon。
```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const options = [
  { value: 'List', icon: h(BarsOutlined) },
  { value: 'Kanban', icon: h(AppstoreOutlined) },
]
const options2 = [
  { value: 'List' },
  { value: 'Kanban' },
]
</script>

<template>
  <sue-segmented :options="options" />
  <br>
  <br>
  <sue-segmented :options="options2">
    <template #iconRender="{ value }">
      <template v-if="value === 'List'">
        <BarsOutlined />
      </template>
      <template v-else-if="value === 'Kanban'">
        <AppstoreOutlined />
      </template>
    </template>
  </sue-segmented>
</template>
```
### 配合name使用
可以为 Segmented 配置 name 参数，为组合内的 input 元素赋予相同的 name 属性，使浏览器把 Segmented 下的 input 真正看作是一组（例如可以通过方向键始终在同一组内更改选项）。
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const value = ref('Weekly')
</script>

<template>
  <sue-segmented v-model:value="value" :options="['Daily', 'Weekly', 'Monthly', 'Quarterly', 'Yearly']" name="group" />
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Segmented 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { SegmentedProps } from '@sue/design-web-vue'
import { CloudOutlined, RocketOutlined, ThunderboltOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const classes: SegmentedProps['classes'] = {
  root: 'custom-segmented-root',
}
const styleFn: SegmentedProps['styles'] = (info) => {
  if (info.props.vertical) {
    return {
      root: {
        border: '1px solid #77BEF0',
        padding: '4px',
        width: '100px',
      },
      icon: {
        color: '#77BEF0',
      },
      item: {
        textAlign: 'start',
      },
    } satisfies SegmentedProps['styles']
  }
  return {}
}

const styles: SegmentedProps['styles'] = {
  root: {
    padding: '4px',
    width: '260px',
  },
}

const options: SegmentedProps['options'] = [
  {
    label: 'Boost',
    value: 'boost',
    icon: h(RocketOutlined),
  },
  {
    label: 'Stream',
    value: 'stream',
    icon: h(ThunderboltOutlined),
  },
  {
    label: 'Cloud',
    value: 'cloud',
    icon: h(CloudOutlined),
  },
]
const segmentedSharedProps: SegmentedProps = {
  options,
  classes,
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-segmented v-bind="segmentedSharedProps" :styles="styles" />
    <sue-segmented v-bind="segmentedSharedProps" :styles="styleFn" vertical />
  </sue-flex>
</template>

<style scoped>
.custom-segmented-root {
  padding: 2px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### Props

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| block | 将宽度调整为父元素宽度的选项 | boolean | false | - |
| classes | 用于自定义 Segmented 组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultValue | 默认选中的值 | string \| number | - | - |
| disabled | 是否禁用 | boolean | false | - |
| options | 数据化配置选项内容 | string\[] \| number\[] \| SegmentedItemType\[] | [] | - |
| orientation | 排列方向 | `horizontal` \| `vertical` | `horizontal` | - |
| size | 控件尺寸 | `large` \| `medium` \| `small` | `medium` | - |
| styles | 用于自定义 Segmented 组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| vertical | 排列方向，与 `orientation` 同时存在，以 `orientation` 优先 | boolean | `false` | - |
| value | 当前选中的值，支持 `v-model:value` | string \| number | - | - |
| shape | 形状 | `default` \| `round` | `default` | - |
| name | Segmented 下所有 `input[type="radio"]` 的 `name` 属性。若未设置，则将回退到随机生成的名称 | string | - | - |

### Events

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 选项变化时的回调函数 | function(value: string \| number) | - |

### Slots

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| iconRender | icon 渲染插槽 | (option: SegmentedLabeledOption) =&gt; any | - |
| labelRender | label 渲染插槽 | (option: SegmentedLabeledOption) =&gt; any | - |

## Types

### SegmentedItemType

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| disabled | 分段项的禁用状态 | boolean | false | - |
| class | 自定义类名 | string | - | - |
| icon | 分段项的显示图标 | VueNode | - | - |
| label | 分段项的显示文本 | VueNode | - | - |
| tooltip | 分段项的工具提示 | string \| [TooltipProps](../tooltip#api) | - | - |
| value | 分段项的值 | string \| number | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Segmented"></ComponentTokenTable>
