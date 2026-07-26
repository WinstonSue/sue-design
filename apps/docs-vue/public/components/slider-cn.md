# Slider

## 何时使用 {#when-to-use}

当用户需要在数值区间/自定义区间内进行选择时，可为连续或离散值。

## 示例 {#examples}

### 基本
基本滑动条。当 `range` 为 `true` 时，渲染为双滑块。当 `disabled` 为 `true` 时，滑块处于不可用状态。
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
### 带输入框的滑块
和 [数字输入框](/components/input-number-cn) 组件保持同步。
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
### 带 icon 的滑块
滑块左右可以设置图标来表达业务含义。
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
### 自定义提示
使用 `tooltip.formatter` 可以格式化 `Tooltip` 的内容，设置 `tooltip.formatter={null}`，则隐藏 `Tooltip`。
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
### 事件
当 Slider 的值发生改变时，会触发 `onChange` 事件，并把改变后的值作为参数传入。在 `mouseup` 或者 `keyup` 时，会触发 `onChangeComplete` 事件，并把当前值作为参数传入。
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
### 带标签的滑块
使用 `marks` 属性标注分段式滑块，使用 `value` / `defaultValue` 指定滑块位置。当 `included=false` 时，表明不同标记间为并列关系。当 `step=null` 时，Slider 的可选值仅有 `marks` 标出来的部分。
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
### 垂直
垂直方向的 Slider。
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
### 控制 ToolTip 的显示
当 `tooltip.open` 为 `true` 时，将始终显示 ToolTip；反之则始终不显示，即使在拖动、移入时也是如此。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref(30)
</script>

<template>
  <sue-slider v-model:value="value" :tooltip="{ open: true }" />
</template>
```
### 反向
设置 `reverse` 可以将滑动条置反。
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
### 范围可拖拽
可以设置 `range.draggableTrack`，使得范围刻度整体可拖拽。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref([20, 50])
</script>

<template>
  <sue-slider v-model:value="value" :range="{ draggableTrack: true }" />
</template>
```
### 多点组合
范围多个点组合。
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
### 动态增减节点
点击添加节点，拖出或者按键删除节点。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Sliders 的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), string&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), string&gt; | - | - |
| defaultValue | 设置初始取值。当 `range` 为 false 时，使用 number，否则用 [number, number] | number \| [number, number] | 0 \| [0, 0] | - |
| disabled | 值为 true 时，滑块为禁用状态 | boolean | false | - |
| dots | 是否只能拖拽到刻度上 | boolean | false | - |
| included | `marks` 不为空对象时有效，值为 true 时表示值为包含关系，false 表示并列 | boolean | true | - |
| keyboard | 支持使用键盘操作 handler | boolean | true | 5.2.0+ |
| marks | 刻度标记，key 的类型必须为 `number` 且取值在闭区间 [min, max] 内，每个标签可以单独设置样式 | object | &#123; number: VueNode &#125; \| &#123; number: &#123; style: CSSProperties, label: VueNode &#125; &#125; | - |
| max | 最大值 | number | 100 | - |
| min | 最小值 | number | 0 | - |
| orientation | 排列方向 | `horizontal` \| `vertical` | `horizontal` | - |
| range | 双滑块模式 | boolean \| [RangeConfig](#rangeconfig) | false | - |
| reverse | 反向坐标轴 | boolean | false | - |
| step | 步长，取值必须大于 0，并且可被 (max - min) 整除。当 `marks` 不为空对象时，可以设置 `step` 为 null，此时 Slider 的可选值仅有 `marks`、`min` 和 `max` | number \| null | 1 | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; \| (info: &#123; props &#125;) =&gt; Record&lt;[SemanticDOM](#semantic-dom), CSSProperties&gt; | - | - |
| tooltip | 设置 Tooltip 相关属性 | [TooltipConfig](#tooltipconfig) | - | 4.23.0 |
| value | 设置当前取值。当 `range` 为 false 时，使用 number，否则用 [number, number]，支持 `v-model:value` | number \| [number, number] | - | - |
| vertical | 值为 true 时，Slider 为垂直方向。与 `orientation` 同时存在，以 `orientation` 优先 | boolean | false | - |

### RangeConfig

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| draggableTrack | 范围刻度是否可被拖拽 | boolean | false | - |
| editable | 启动动态增减节点，不能和 `draggableTrack` 一同使用 | boolean | false | 5.20.0 |
| minCount | 配置 `editable` 时，最小节点数量 | number | 0 | 5.20.0 |
| maxCount | 配置 `editable` 时，最大节点数量 | number | - | 5.20.0 |

### TooltipConfig

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| autoAdjustOverflow | 是否自动调整弹出位置 | boolean | true | 5.8.0 |
| formatter | Slider 会把当前值传给 `formatter`，并在 Tooltip 中显示 `formatter` 的返回值，若为 null，则隐藏 Tooltip | (value: number) =&gt; VueNode \| null | IDENTITY | 4.23.0 |
| getPopupContainer | Tooltip 渲染父节点，默认渲染到 body 上 | (triggerNode: HTMLElement) =&gt; HTMLElement | () =&gt; document.body | 4.23.0 |
| open | 值为 true 时，Tooltip 将会始终显示；否则始终不显示，哪怕在拖拽及移入时 | boolean | - | 4.23.0 |
| placement | 设置 Tooltip 展示位置。参考 [Tooltip](/components/tooltip/) | string | - | 4.23.0 |

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 当 Slider 的值发生改变时，会触发 change 事件，并把改变后的值作为参数传入 | (value: number \| [number, number]) =&gt; void | - |
| changeComplete | 与 `mouseup` 和 `keyup` 触发时机一致，把当前值作为参数传入 | (value: number \| [number, number]) =&gt; void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| mark | 自定义刻度内容 | (mark: &#123; point: number; label?: any &#125;) =&gt; VueNode | - |

### 方法 {#methods}

| 名称 | 说明 | 版本 |
| --- | --- | --- |
| blur() | 移除焦点 | - |
| focus() | 获取焦点 | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Slider"></ComponentTokenTable>
