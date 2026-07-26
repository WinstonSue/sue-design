# InputNumber

## 何时使用 {#when-to-use}

当需要获取标准数值时。

## 示例 {#examples}

### 基本
数字输入框。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(3)
</script>

<template>
  <sue-input-number v-model:value="value" :min="1" :max="10" />
</template>
```
### 三种大小
三种大小的数字输入框，当 size 分别为 `large`、`medium` 和 `small` 时，输入框高度为 `40px`、`32px` 和 `24px`。
```vue
<script setup lang="ts">
import { ref } from 'vue'

function onChange(value: number | null) {
  console.log('changed', value)
}

const value1 = ref(3)
const value2 = ref(3)
const value3 = ref(3)
</script>

<template>
  <sue-space wrap>
    <sue-input-number v-model:value="value1" size="large" :min="1" :max="100000" @change="onChange" />
    <sue-input-number v-model:value="value2" :min="1" :max="100000" @change="onChange" />
    <sue-input-number v-model:value="value3" size="small" :min="1" :max="100000" @change="onChange" />
  </sue-space>
</template>
```
### 不可用
点击按钮切换可用状态。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(true)

function toggle() {
  disabled.value = !disabled.value
}
const value = ref(3)
</script>

<template>
  <div>
    <sue-input-number v-model:value="value" :min="1" :max="10" :disabled="disabled" />
    <div style="margin-top: 20px;">
      <sue-button type="primary" @click="toggle">
        Toggle disabled
      </sue-button>
    </div>
  </div>
</template>
```
### 高精度小数
通过 `stringMode` 开启高精度小数支持，`onChange` 事件将返回 string 类型。对于旧版浏览器，你需要 BigInt polyfill。
```vue
<script setup lang="ts">
import { ref } from 'vue'

function onChange(value: string) {
  console.log('changed', value)
}
const value = ref(1)
</script>

<template>
  <sue-input-number
    v-model:value="value"
    style="width: 200px;"
    min="0"
    max="10"
    step="0.00000000000001"
    string-mode
    @change="onChange"
  />
</template>
```
### 格式化展示
通过 `formatter` 格式化数字，以展示具有具体含义的数据，往往需要配合 `parser` 一起使用。
```vue
<script setup lang="ts">
import type { InputNumberProps } from '@sue/design-web-vue'
import { ref } from 'vue'

function onChange(value: number | null) {
  console.log('changed', value)
}

const formatter: InputNumberProps['formatter'] = (value) => {
  const [start, end] = `${value}`.split('.') || []
  const v = `${start}`.replace(/\B(?=(\d{3})+(?!\d))/g, ',')
  return `$ ${end ? `${v}.${end}` : `${v}`}`
}

function parser(value: string | undefined) {
  return value?.replace(/\$\s?|(,*)/g, '') as unknown as number
}

const percentFormatter: InputNumberProps['formatter'] = (value) => {
  return `${value}%`
}

function percentParser(value: string | undefined) {
  return value?.replace('%', '') as unknown as number
}
const value1 = ref(1000)
const value2 = ref(100)
</script>

<template>
  <sue-space>
    <sue-input-number
      v-model:value="value1"
      :formatter="formatter"
      :parser="parser"
      @change="onChange"
    />
    <sue-input-number
      v-model:value="value2"
      :min="0"
      :max="100"
      :formatter="percentFormatter"
      :parser="percentParser"
      @change="onChange"
    />
  </sue-space>
</template>
```
### 键盘行为
使用 `keyboard` 属性可以控制键盘行为。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const keyboard = ref(true)
const value = ref(3)
</script>

<template>
  <sue-space>
    <sue-input-number v-model:value="value" :min="1" :max="10" :keyboard="keyboard" />
    <sue-checkbox v-model:checked="keyboard">
      Toggle keyboard
    </sue-checkbox>
  </sue-space>
</template>
```
### 鼠标滚轮
启用鼠标滚轮控制。
```vue
<script setup lang="ts">
import { ref } from 'vue'

function onChange(value: number) {
  console.log('changed', value)
}
const value = ref(3)
</script>

<template>
  <sue-input-number
    v-model:value="value" :min="1" :max="10" change-on-wheel @change="onChange"
  />
</template>
```
### 形态变体
InputNumber 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
```vue
<template>
  <sue-flex vertical :gap="12">
    <sue-input-number placeholder="Outlined" style="width: 200px;" />
    <sue-input-number placeholder="Filled" variant="filled" style="width: 200px;" />
    <sue-input-number placeholder="Borderless" variant="borderless" style="width: 200px;" />
    <sue-input-number placeholder="Underlined" variant="underlined" style="width: 200px;" />
  </sue-flex>
</template>
```
### 拨轮
数字拨轮。
```vue
<script setup lang="ts">
import { ref } from 'vue'

function onChange(value: number | null) {
  console.log('changed', value)
}

const value1 = ref(3)
const value2 = ref(3)
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-input-number
      v-model:value="value1"
      mode="spinner"
      :min="1"
      :max="10"
      placeholder="Outlined"
      style="width: 150px;"
      @change="onChange"
    />
    <sue-input-number
      v-model:value="value2"
      mode="spinner"
      variant="filled"
      :min="1"
      :max="10"
      placeholder="Filled"
      style="width: 150px;"
      @change="onChange"
    />
  </sue-flex>
</template>
```
### 超出边界
当通过受控将 `value` 超出边界时，提供警告样式。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | number | null>('99')

function reset() {
  value.value = 99
}
</script>

<template>
  <sue-space>
    <sue-input-number v-model:value="value" :min="1" :max="10" />
    <sue-button type="primary" @click="reset">
      Reset
    </sue-button>
  </sue-space>
</template>
```
### 前缀/后缀
在输入框上添加前缀或后缀图标。
```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-input-number prefix="￥" style="width: 100%;" />

    <sue-space-compact block>
      <sue-space-addon>
        <UserOutlined />
      </sue-space-addon>
      <sue-input-number prefix="￥" style="width: 100%;" />
    </sue-space-compact>

    <sue-input-number prefix="￥" disabled style="width: 100%;" />

    <sue-input-number suffix="RMB" style="width: 100%;" />
  </sue-flex>
</template>
```
### 自定义状态
使用 `status` 为 InputNumber 添加状态，可选 `error` 或者 `warning`。
```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space direction="vertical" style="width: 100%;">
    <sue-input-number status="error" style="width: 100%;" />
    <sue-input-number status="warning" style="width: 100%;" />
    <sue-input-number status="error" style="width: 100%;">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input-number>
    <sue-input-number status="warning" style="width: 100%;">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </sue-input-number>
  </sue-space>
</template>
```
### 聚焦
聚焦额外配置属性。
```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'

const value = ref(999)
const inputRef = useTemplateRef('input')
function handleFocus(options: unknown) {
  inputRef.value?.focus(options)
}
</script>

<template>
  <sue-space vertical style="width: 100%;">
    <sue-space wrap>
      <sue-button @click="() => handleFocus({ cursor: 'start' })">
        Focus at first
      </sue-button>
      <sue-button @click="() => handleFocus({ cursor: 'end' })">
        Focus at last
      </sue-button>
      <sue-button @click="() => handleFocus({ cursor: 'all' })">
        Focus to select all
      </sue-button>
      <sue-button @click="() => handleFocus({ preventScroll: true })">
        Focus prevent scroll
      </sue-button>
    </sue-space>
    <sue-input-number ref="input" v-model:value="value" style="width: 100%;" />
  </sue-space>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 InputNumber 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { InputNumberProps } from '@sue/design-web-vue'

const shardStyle = {
  root: 'shard',
}
const styleObject: InputNumberProps['styles'] = {
  input: {
    fontSize: '14px',
  },
}
const styleFn: InputNumberProps['styles'] = ({ props }) => {
  if (props.size === 'large') {
    return {
      root: {
        backgroundColor: 'rgba(250,250,250, 0.5)',
        borderColor: '#722ed1',
      },
    } satisfies InputNumberProps['styles']
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-input-number :classes="shardStyle" :styles="styleObject" placeholder="Object" />
    <sue-input-number :classes="shardStyle" :styles="styleFn" placeholder="Function" size="large" />
  </sue-flex>
</template>

<style scoped>
.shard {
  border: 1px solid #1677ff;
  border-radius: 8px;
  width: 200px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| size | 输入框大小 | SizeType | - | - |
| status | 设置校验状态 | InputStatus | - | - |
| disabled | 禁用 | boolean | false | - |
| addonBefore | 带标签的 input，设置前置标签，请使用 Space.Compact 替换 | VueNode | - | - |
| addonAfter | 带标签的 input，设置后置标签，请使用 Space.Compact 替换 | VueNode | - | - |
| prefix | 带有前缀图标的 input | VueNode | - | - |
| suffix | 带有后缀图标的 input | VueNode | - | - |
| variant | 形态变体 | Variant | `outlined` | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | InputNumberClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | InputNumberStylesType | - | - |
| controls | 是否显示增减按钮，也可设置自定义箭头图标 | boolean \| &#123; upIcon?: VueNode, downIcon?: VueNode &#125; | - | - |
| type | - | 'number' \| 'text' | - | - |
| max | 最大值 | number | [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) | - |
| min | 最小值 | number | [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/zh-CN/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER) | - |
| step | 每次改变步数，可以为小数 | 'number' \| 'string' | 1 | - |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 变化回调 | (value: any) =&gt; void | - |
| update:value | - | (value: any) =&gt; void | - |
| input | - | (text: string) =&gt; void | - |
| pressEnter | 按下回车的回调 | (e: KeyboardEvent) =&gt; void | - |
| step | `@step`点击上下箭头、键盘、滚轮的回调 | (value: any, info: InputNumberStepContext) =&gt; void | - |
| mousedown | - | (e: MouseEvent) =&gt; void | - |
| click | - | (e: MouseEvent) =&gt; void | - |
| mouseup | - | (e: MouseEvent) =&gt; void | - |
| mouseleave | - | (e: MouseEvent) =&gt; void | - |
| mousemove | - | (e: MouseEvent) =&gt; void | - |
| mouseenter | - | (e: MouseEvent) =&gt; void | - |
| mouseout | - | (e: MouseEvent) =&gt; void | - |
| focus | - | (e: FocusEvent) =&gt; void | - |
| blur | - | (e: FocusEvent) =&gt; void | - |
| keydown | - | (e: KeyboardEvent) =&gt; void | - |
| keyup | - | (e: KeyboardEvent) =&gt; void | - |
| compositionstart | - | (e: CompositionEvent) =&gt; void | - |
| compositionend | - | (e: CompositionEvent) =&gt; void | - |
| beforeinput | - | (e: InputEvent) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| prefix | 带有前缀图标的 input | () =&gt; any | - |
| suffix | 带有后缀图标的 input | () =&gt; any | - |
| addonBefore | 带标签的 input，设置前置标签，请使用 Space.Compact 替换 | () =&gt; any | - |
| addonAfter | 带标签的 input，设置后置标签，请使用 Space.Compact 替换 | () =&gt; any | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）

<ComponentTokenTable component="InputNumber" />

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。
