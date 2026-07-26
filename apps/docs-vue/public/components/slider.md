# Slider

## When To Use {#when-to-use}

Used to input a value within a specified range.

## Examples {#examples}

### Basic
Basic slider. When `range` is `true`, display as dual thumb mode. When `disable` is `true`, the slider will not be interactable.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(false)
const value = ref(30)
const valueRange = ref([20, 50])
</script>

<template>
  <sue-slider v-model:value="value" :disabled="disabled" />
  <sue-slider v-model:value="valueRange" range :disabled="disabled" />
  Disabled: <sue-switch v-model:checked="disabled" size="small" />
</template>
```
### Slider with InputNumber
Synchronize with [InputNumber](/components/input-number/) component.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const inputValue = ref<number>(1)
const inputValueDecimal = ref<number>(0)
</script>

<template>
  <sue-space style="width: 100%" vertical>
    <sue-row>
      <sue-col :span="12">
        <sue-slider
          v-model:value="inputValue"
          :min="1"
          :max="20"
        />
      </sue-col>
      <sue-col :span="4">
        <sue-input-number
          v-model:value="inputValue"
          :min="1"
          :max="20"
          style="margin: 0 16px"
        />
      </sue-col>
    </sue-row>
    <sue-row>
      <sue-col :span="12">
        <sue-slider
          v-model:value="inputValueDecimal"
          :min="0"
          :max="1"
          :step="0.01"
        />
      </sue-col>
      <sue-col :span="4">
        <sue-input-number
          v-model:value="inputValueDecimal"
          :min="0"
          :max="1"
          style="margin: 0 16px"
          :step="0.01"
        />
      </sue-col>
    </sue-row>
  </sue-space>
</template>
```
### Slider with icon
You can add an icon beside the slider to make it meaningful.
```vue
<script setup lang="ts">
import { FrownOutlined, SmileOutlined } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

const props = defineProps<{
  min?: number
  max?: number
}>()

const min = computed(() => props.min ?? 0)
const max = computed(() => props.max ?? 20)
const value = ref(0)

const mid = computed(() => Number(((max.value - min.value) / 2).toFixed(5)))
const preColorCls = computed(() => (value.value >= mid.value ? '' : 'icon-wrapper-active'))
const nextColorCls = computed(() => (value.value >= mid.value ? 'icon-wrapper-active' : ''))
</script>

<template>
  <div class="icon-wrapper">
    <FrownOutlined :class="preColorCls" />
    <sue-slider v-model:value="value" :min="min" :max="max" />
    <SmileOutlined :class="nextColorCls" />
  </div>
</template>

<style scoped>
.icon-wrapper {
  position: relative;
  padding: 0 30px;
}

.icon-wrapper .sueicon {
  position: absolute;
  top: -2px;
  width: 16px;
  height: 16px;
  color: rgba(0, 0, 0, 0.25);
  font-size: 16px;
  line-height: 1;
}

.icon-wrapper .icon-wrapper-active {
  color: rgba(0, 0, 0, 0.45);
}

.icon-wrapper .sueicon:first-child {
  inset-inline-start: 0;
}

.icon-wrapper .sueicon:last-child {
  inset-inline-end: 0;
}
</style>
```
### Customize tooltip
Use `tooltip.formatter` to format content of `Tooltip`. If `tooltip.formatter` is null, hide it.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
const value2 = ref(30)

function formatter(value: number) {
  return `${value}%`
}
</script>

<template>
  <sue-slider v-model:value="value" :tooltip="{ formatter }" />
  <sue-slider v-model:value="value2" :tooltip="{ formatter: null }" />
</template>
```
### Event
The `onChange` callback function will fire when the user changes the slider's value. The `onChangeComplete` callback function will fire when `mouseup` or `keyup` fired.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
const valueRange = ref([20, 50])

function onChange(val: number | number[]) {
  console.log('onChange: ', val)
}

function onChangeComplete(val: number | number[]) {
  console.log('onChangeComplete: ', val)
}
</script>

<template>
  <sue-slider v-model:value="value" @change="onChange" @after-change="onChangeComplete" />
  <sue-slider
    v-model:value="valueRange"
    range
    :step="10"
    @change="onChange"
    @after-change="onChangeComplete"
  />
</template>
```
### Graduated slider
Using `marks` property to mark a graduated slider, use `value` or `defaultValue` to specify the position of thumb. When `included` is false, means that different thumbs are coordinative. when `step` is null, users can only slide the thumbs onto marks.
```vue
<script setup lang="ts">
import { h, ref } from 'vue'

const marks = ref<Record<number, any>>({
  0: '0°C',
  26: '26°C',
  37: '37°C',
  100: {
    style: {
      color: '#f50',
    },
    label: h('strong', '100°C'),
  },
})

const value1 = ref(37)
const value2 = ref([26, 37])
const value3 = ref(37)
const value4 = ref(37)
const value5 = ref(37)
</script>

<template>
  <h4>included=true</h4>
  <sue-slider v-model:value="value1" :marks="marks" />
  <sue-slider v-model:value="value2" range :marks="marks" />

  <h4>included=false</h4>
  <sue-slider v-model:value="value3" :marks="marks" :included="false" />

  <h4>marks & step</h4>
  <sue-slider v-model:value="value4" :marks="marks" :step="10" />

  <h4>step=null</h4>
  <sue-slider v-model:value="value5" :marks="marks" :step="null" />
</template>

<style scoped>
h4 {
  margin: 0 0 16px;
}

:deep(.sue-slider-with-marks) {
  margin-bottom: 44px;
}
</style>
```
### Vertical
The vertical Slider.
```vue
<script setup lang="ts">
import { h, ref } from 'vue'

const value = ref(30)
const valueRange = ref([20, 50])
const valueMarks = ref([26, 37])

const style = {
  display: 'inline-block',
  height: '300px',
  marginInlineStart: '70px',
}

const marks = {
  0: '0°C',
  26: '26°C',
  37: '37°C',
  100: {
    style: { color: '#f50' },
    label: h('strong', '100°C'),
  },
}
</script>

<template>
  <div :style="style">
    <sue-slider v-model:value="value" vertical />
  </div>
  <div :style="style">
    <sue-slider v-model:value="valueRange" vertical range :step="10" />
  </div>
  <div :style="style">
    <sue-slider v-model:value="valueMarks" vertical range :marks="marks" />
  </div>
</template>
```
### Control ToolTip
When `tooltip.open` is `true`, ToolTip will always show, if set to `false` the ToolTip will not show, even if dragging or hovering.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
</script>

<template>
  <sue-slider v-model:value="value" :tooltip="{ open: true }" />
</template>
```
### Reverse
Using `reverse` to render slider reversely.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const reverse = ref(true)
const value = ref(30)
const valueRange = ref([20, 50])
</script>

<template>
  <sue-slider v-model:value="value" :reverse="reverse" />
  <sue-slider v-model:value="valueRange" range :reverse="reverse" />
  Reversed: <sue-switch v-model:checked="reverse" size="small" />
</template>
```
### Draggable Track
Make range track draggable by setting `range.draggableTrack`.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([20, 50])
</script>

<template>
  <sue-slider v-model:value="value" :range="{ draggableTrack: true }" />
</template>
```
### Multiple Handles
Multiple handles combination.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([0, 10, 20])

function getGradientColor(percentage: number) {
  const startColor = [135, 208, 104]
  const endColor = [255, 204, 199]

  const midColor = startColor.map((start, i) => {
    const end = endColor[i]
    const delta = end - start
    return (start + delta * percentage).toFixed(0)
  })

  return `rgb(${midColor.join(',')})`
}
</script>

<template>
  <sue-slider
    v-model:value="value"
    range
    :styles="{
      track: {
        background: 'transparent',
      },
      tracks: {
        background: `linear-gradient(to right, ${getGradientColor(value[0] / 100)} 0%, ${getGradientColor(value[value.length - 1] / 100)} 100%)`,
      },
    }"
  />
</template>
```
### Dynamic edit nodes
Click to add a node, drag out or press the key to delete the node.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([20, 80])
</script>

<template>
  <sue-slider
    v-model:value="value"
    :range="{ editable: true, minCount: 1, maxCount: 5 }"
  />
</template>
```
### Customize Semantic Elements
You can customize the [semantic dom](#semantic-dom) style of Sliders by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
const valueVertical = ref(30)

const stylesObject = {
  track: { backgroundImage: 'linear-gradient(180deg, #91caff, #1677ff)' },
  handle: { borderColor: '#1677ff', boxShadow: '0 2px 8px #1677ff' },
}

function stylesFn(info: any) {
  if (info.props.orientation === 'vertical') {
    return {
      root: { height: '300px' },
      track: { backgroundImage: 'linear-gradient(180deg, #722cc0, #722ed1)' },
      handle: { borderColor: '#722ed1', boxShadow: '0 2px 8px #722ed1' },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-slider v-model:value="value" class="custom-slider" :styles="stylesObject" />
    <sue-slider
      v-model:value="valueVertical"
      class="custom-slider-vertical"
      orientation="vertical"
      reverse
      :styles="stylesFn"
    />
  </sue-flex>
</template>

<style scoped>
.custom-slider {
  width: 300px;
}
.custom-slider-vertical {
  width: 100px;
}
.custom-slider-vertical:hover :deep(.sue-slider-handle):after {
  box-shadow: 0 0 0 2px #722ed1;
}

.custom-slider-vertical :deep(.sue-slider-handle):hover::after,
.custom-slider-vertical :deep(.sue-slider-handle):active::after,
.custom-slider-vertical :deep(.sue-slider-handle):focus::after,
.custom-slider-vertical :deep(.sue-slider-handle)::after {
  box-shadow: 0 0 0 2px #722ed1;
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props {#props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultValue | The default value of the slider. When `range` is false, use number, otherwise, use [number, number] | number \| [number, number] | 0 \| [0, 0] | - |
| disabled | If true, the slider will not be interactive | boolean | false | - |
| dots | Whether the thumb can only be dragged to tick marks | boolean | false | - |
| included | Takes effect when `marks` is not null. True means containment and false means coordinative | boolean | true | - |
| keyboard | Support using keyboard to move handlers | boolean | true | 5.2.0+ |
| marks | Tick marks of Slider. The type of key must be `number`, and must be in closed interval [min, max]. Each mark can declare its own style | object | &#123; number: VueNode &#125; \| &#123; number: &#123; style: CSSProperties, label: VueNode &#125; &#125; | - |
| max | The maximum value the slider can slide to | number | 100 | - |
| min | The minimum value the slider can slide to | number | 0 | - |
| orientation | Orientation direction | `horizontal` \| `vertical` | `horizontal` | - |
| range | Enable dual thumb mode for range selection | boolean \| [RangeConfig](#rangeconfig) | false | - |
| reverse | Reverse the component | boolean | false | - |
| step | The granularity the slider can step through values. Must be greater than 0, and be divisible by (max - min). When `step` is `null` and `marks` exist, valid points will only be marks, `min` and `max` | number \| null | 1 | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| tooltip | The tooltip related props | [TooltipConfig](#tooltipconfig) | - | 4.23.0 |
| value | The value of slider. When `range` is false, use number, otherwise, use [number, number], support `v-model:value` | number \| [number, number] | - | - |
| vertical | If true, the slider will be vertical. Simultaneously existing with `orientation`, `orientation` takes priority | boolean | false | - |

### RangeConfig

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| draggableTrack | Whether range track can be dragged | boolean | false | - |
| editable | Dynamic edit nodes. Cannot be used with `draggableTrack` | boolean | false | 5.20.0 |
| minCount | The minimum count of nodes | number | 0 | 5.20.0 |
| maxCount | The maximum count of nodes | number | - | 5.20.0 |

### TooltipConfig

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| autoAdjustOverflow | Whether to automatically adjust the popup position | boolean | true | 5.8.0 |
| formatter | Slider will pass its value to `formatter`, display its value in Tooltip, and hide the Tooltip when the returned value is null | (value: number) =&gt; VueNode \| null | IDENTITY | 4.23.0 |
| getPopupContainer | The DOM container of the Tooltip. The default behavior is to create a div element in the body | (triggerNode: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | 4.23.0 |
| open | If true, Tooltip will always be visible; if false, it will never be visible, even when dragging or hovering | boolean | - | 4.23.0 |
| placement | Set Tooltip display position. Ref [Tooltip](/components/tooltip/) | string | - | 4.23.0 |

### Events {#events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback function that is fired when the user changes the slider's value | (value: number \| [number, number]) =&gt; void | - |
| changeComplete | Fire when `mouseup` or `keyup` is fired | (value: number \| [number, number]) =&gt; void | - |

### Slots {#slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| mark | Custom mark content | (mark: &#123; point: number; label?: any &#125;) =&gt; VueNode | - |

### Methods {#methods}

| Name | Description | Version |
| --- | --- | --- |
| blur() | Remove focus | - |
| focus() | Get focus | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Slider"></ComponentTokenTable>
