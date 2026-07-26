# InputNumber

## When To Use {#when-to-use}

When a numeric value needs to be provided.

## Examples {#examples}

### Basic
Numeric-only input box.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(3)
</script>

<template>
  <sue-input-number v-model:value="value" :min="1" :max="10" />
</template>
```
### Sizes
There are three sizes available to a numeric input box: large (40px), medium (32px), and small (24px).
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
### Disabled
Click the button to toggle between available and disabled states.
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
### High precision decimals
Use `stringMode` to support high precision decimals support. `onChange` will return string value instead. You need polyfill of BigInt if browser not support.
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
### Formatter
Display value within it's situation with `formatter`, and we usually use `parser` at the same time.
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
### Keyboard
Control keyboard behavior by `keyboard`.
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
### Wheel
Control with mouse wheel.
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
### Variants
Variants of InputNumber, there are four variants: `outlined` `filled` `borderless` and `underlined`.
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
### Spinner
Digit spinner.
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
### Out of range
Show warning style when `value` is out of range by control.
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
### Prefix / Suffix
Add a prefix or suffix inside input.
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
### Status
Add status to InputNumber with `status`, which could be `error` or `warning`.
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
### Focus
Focus with additional option.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of the InputNumber by passing objects/functions through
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

Common props ref：[Common props](/docs/vue/common-props)

### Props {#props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| size | The height of input box | SizeType | - | - |
| status | Set validation status | InputStatus | - | - |
| disabled | If the input is disabled | boolean | false | - |
| addonBefore | The label text displayed before (on the left side of) the input field, please use Space.Compact instead | VueNode | - | - |
| addonAfter | The label text displayed after (on the right side of) the input field, please use Space.Compact instead | VueNode | - | - |
| prefix | The prefix icon for the Input | VueNode | - | - |
| suffix | The suffix icon for the Input | VueNode | - | - |
| variant | Variants of Input | Variant | `outlined` | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | InputNumberClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | InputNumberStylesType | - | - |
| controls | Whether to show `+-` controls, or set custom arrow icons | boolean \| &#123; upIcon?: VueNode, downIcon?: VueNode &#125; | - | - |
| type | - | 'number' \| 'text' | - | - |
| max | The max value | number | [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) | - |
| min | The min value | number | [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER) | - |
| step | The number to which the current value is increased or decreased. It can be an integer or decimal | 'number' \| 'string' | 1 | - |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | The callback triggered when the value is changed | (value: any) =&gt; void | - |
| update:value | - | (value: any) =&gt; void | - |
| input | - | (text: string) =&gt; void | - |
| pressEnter | The callback function that is triggered when Enter key is pressed | (e: KeyboardEvent) =&gt; void | - |
| step | `@step`The callback function that is triggered when click up or down buttons / Keyboard / Wheel | (value: any, info: InputNumberStepContext) =&gt; void | - |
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

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| prefix | The prefix icon for the Input | () =&gt; any | - |
| suffix | The suffix icon for the Input | () =&gt; any | - |
| addonBefore | The label text displayed before (on the left side of) the input field, please use Space.Compact instead | () =&gt; any | - |
| addonAfter | The label text displayed after (on the right side of) the input field, please use Space.Compact instead | () =&gt; any | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="InputNumber" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
