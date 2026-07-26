# Rate

## 何时使用 {#when-to-use}

- 对评价进行展示。
- 对事物进行快速的评级操作。

## 示例 {#examples}

### 基本
最简单的用法。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(0)
</script>

<template>
  <sue-rate v-model:value="value" />
</template>
```
### 半星
支持选中半星。
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const val = ref(2.5)
</script>

<template>
  <sue-rate v-model:value="val" allow-half />
</template>
```
### 文案展现
给评分组件加上文案展示。
```vue
<script setup lang="ts">
import type { RateProps } from '@sue/design-web-vue'
import { ref } from 'vue'

function getDescTitle(value: number, desc: RateProps['tooltips']) {
  const item = desc?.[value - 1]
  return typeof item === 'object' ? item.title : item
}
const desc: RateProps['tooltips'] = [
  'terrible',
  { placement: 'top', title: 'bad', trigger: 'hover' },
  'normal',
  'good',
  'wonderful',
]
const value = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-rate v-model:value="value" :tooltips="desc" />
    <template v-if="value">
      <span>{{ getDescTitle(value, desc) }}</span>
    </template>
  </sue-flex>
</template>
```
### 只读
只读，无法进行鼠标交互。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(2)
</script>

<template>
  <sue-rate v-model:value="value" disabled />
</template>
```
### 清除
支持允许或者禁用清除。
```vue
<script lang="ts" setup>
import { ref } from 'vue'

const val = ref(3)
const val1 = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-flex gap="middle">
      <sue-rate v-model:value="val" />
      <span>allowClear: true</span>
    </sue-flex>
    <sue-flex gap="middle">
      <sue-rate v-model:value="val1" :allow-clear="false" />
      <span>allowClear: false</span>
    </sue-flex>
  </sue-flex>
</template>
```
### 其他字符
可以将星星替换为其他字符，比如字母，数字，字体图标甚至中文。
```vue
<script lang="ts" setup>
import { HeartOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-rate v-model:value="value1" :character="h(HeartOutlined)" allow-half />
    <sue-rate v-model:value="value2" character="A" allow-half style="font-size: 36px" />
    <sue-rate v-model:value="value3" character="好" allow-half />
  </sue-flex>
</template>
```
### 自定义字符
可以使用 `(RateProps) => ReactNode` 的方式自定义每一个字符。
```vue
<script lang="ts" setup>
import { FrownOutlined, MehOutlined, SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const customIcons: Record<number, any> = {
  1: h(FrownOutlined),
  2: h(FrownOutlined),
  3: h(MehOutlined),
  4: h(SmileOutlined),
  5: h(SmileOutlined),
}
const value = ref(2)
const value2 = ref(3)
</script>

<template>
  <sue-flex gap="middle" vertical>
    <sue-rate v-model:value="value" :character="({ index = 0 }) => index + 1" />
    <sue-rate v-model:value="value2" :character="({ index = 0 }) => customIcons[index + 1]" />
  </sue-flex>
</template>
```
### 其它尺寸
三种尺寸。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value1 = ref(0)
const value2 = ref(0)
const value3 = ref(0)
</script>

<template>
  <sue-flex vertical :gap="12">
    <sue-rate v-model:value="value1" size="large" />
    <sue-rate v-model:value="value2" />
    <sue-rate v-model:value="value3" size="small" />
  </sue-flex>
</template>
```
### 组件 Token
调试使用。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(2.5)
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Rate: {
          starColor: 'blue',
          starSize: 40,
          starHoverScale: 'scale(2)',
          starBg: 'red',
        },
      },
    }"
  >
    <sue-rate v-model:value="value" allow-half />
  </sue-config-provider>
</template>
```

## API

### 属性 {#props}

通用属性参考：[通用属性](/docs/vue/common-props)

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 是否允许再次点击后清除 | boolean | true |  |
| allowHalf | 是否允许半选 | boolean | false |  |
| character | 自定义字符 | VueNode \| (RateProps) => VueNode | &lt;StarFilled /> | - |
| count | star 总数 | number | 5 |  |
| defaultValue | 默认值 | number | 0 |  |
| disabled | 只读，无法进行交互 | boolean | false |  |
| keyboard | 支持使用键盘操作 | boolean | true | - |
| size | 星星尺寸 | 'small' \| 'medium' \| 'large' | 'medium' |  |
| tooltips | 自定义每项的提示信息 | [TooltipProps](/components/tooltip-cn#api)[\] \| string\[] | - |  |
| value | 当前数，受控值，支持 `v-model:value` | number | - |  |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 选择时的回调 | (value: number) =&gt; void | - |
| hoverChange | 鼠标经过时数值变化的回调 | (value: number) =&gt; void | - |
| focus | 获取焦点时的回调 | () =&gt; void | - |
| blur | 失去焦点时的回调 | () =&gt; void | - |
| keydown | 按键回调 | (e: KeyboardEvent) =&gt; void | - |
| mouseleave | 鼠标离开时的回调 | (e: FocusEvent) =&gt; void | - |

### 方法 {#methods}

| 名称    | 说明         |
| ------- | ------------ |
| blur()  | 移除焦点     |
| focus() | 获取焦点     |

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Rate"></ComponentTokenTable>
