# Progress

## 何时使用 {#when-to-use}

在操作需要较长时间才能完成时，为用户显示该操作的当前进度和状态。

- 当一个操作会打断当前界面，或者需要在后台运行，且耗时可能超过 2 秒时；
- 当需要显示一个操作完成的百分比时。

## 示例 {#examples}

### 进度条
标准的进度条。
```vue
<template>
  <sue-flex gap="small" vertical>
    <sue-progress :percent="30" />
    <sue-progress :percent="50" status="active" />
    <sue-progress :percent="70" status="exception" />
    <sue-progress :percent="100" />
    <sue-progress :percent="50" :show-info="false" />
  </sue-flex>
</template>
```
### 进度圈
圈形的进度。
```vue
<template>
  <sue-flex gap="small" wrap>
    <sue-progress type="circle" :percent="75" />
    <sue-progress type="circle" :percent="70" status="exception" />
    <sue-progress type="circle" :percent="100" />
  </sue-flex>
</template>
```
### 小型进度条
适合放在较狭窄的区域内。
```vue
<template>
  <sue-flex vertical gap="small" style="width: 180px">
    <sue-progress :percent="30" size="small" />
    <sue-progress :percent="50" size="small" status="active" />
    <sue-progress :percent="70" size="small" status="exception" />
    <sue-progress :percent="100" size="small" />
  </sue-flex>
</template>
```
### 响应式进度圈
响应式的圈形进度，当 `size` 小于等于 20 的时候，进度信息将不会显示在进度圈里面，而是以 Tooltip 的形式显示。
```vue
<template>
  <sue-flex align="center" gap="small">
    <sue-progress
      type="circle"
      rail-color="#e6f4ff"
      :percent="60"
      :stroke-width="20"
      :size="14"
      :format="number => `进行中，已完成${number}%`"
    />
    <span>代码发布</span>
  </sue-flex>
</template>
```
### 小型进度圈
小一号的圈形进度。
```vue
<template>
  <sue-flex wrap gap="small">
    <sue-progress type="circle" :percent="30" :size="80" />
    <sue-progress type="circle" :percent="70" status="exception" :size="80" />
    <sue-progress type="circle" :percent="100" :size="80" />
  </sue-flex>
</template>
```
### 动态展示
会动的进度条才是好进度条。
```vue
<script setup lang="ts">
import { MinusOutlined, PlusOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const percent = ref(0)

function increase() {
  percent.value = Math.min(100, percent.value + 10)
}

function decline() {
  percent.value = Math.max(0, percent.value - 10)
}
</script>

<template>
  <sue-flex vertical gap="small">
    <sue-flex vertical gap="small">
      <sue-progress :percent="percent" type="line" />
      <sue-progress :percent="percent" type="circle" />
    </sue-flex>
    <sue-space-compact>
      <sue-button @click="decline">
        <template #icon>
          <MinusOutlined />
        </template>
      </sue-button>
      <sue-button @click="increase">
        <template #icon>
          <PlusOutlined />
        </template>
      </sue-button>
    </sue-space-compact>
  </sue-flex>
</template>
```
### 自定义文字格式
`format` 属性指定格式。
```vue
<template>
  <sue-flex gap="small" wrap>
    <sue-progress type="circle" :percent="75" :format="percent => `${percent} Days`" />
    <sue-progress type="circle" :percent="100" :format="() => 'Done'" />
  </sue-flex>
</template>
```
### 仪表盘
通过设置 `type="dashboard"`，可以很方便地实现仪表盘样式的进度条。
```vue
<script setup lang="ts">
import type { ProgressProps } from '@sue/design-web-vue'
import { ref } from 'vue'

type GapPlacement = NonNullable<ProgressProps['gapPlacement']>

const gapPlacement = ref<GapPlacement>('bottom')
const gapDegree = ref<number>(50)
</script>

<template>
  <sue-flex vertical gap="large">
    <div>
      gapDegree:
      <sue-segmented
        v-model:value="gapDegree"
        :options="[
          { label: 50, value: 50 },
          { label: 100, value: 100 },
        ]"
      />
    </div>
    <div>
      gapPlacement:
      <sue-segmented
        v-model:value="gapPlacement"
        :options="[
          { label: 'start', value: 'start' },
          { label: 'end', value: 'end' },
          { label: 'top', value: 'top' },
          { label: 'bottom', value: 'bottom' },
        ]"
      />
    </div>
    <sue-progress type="dashboard" :gap-degree="gapDegree" :percent="30" :gap-placement="gapPlacement" />
  </sue-flex>
</template>
```
### 分段进度条
分段展示进度，可以用于细化进度语义。
```vue
<template>
  <sue-flex gap="small" vertical>
    <sue-tooltip title="3 done / 3 in progress / 4 to do">
      <sue-progress :percent="60" :success="{ percent: 30 }" />
    </sue-tooltip>
    <sue-flex gap="small" wrap>
      <sue-tooltip title="3 done / 3 in progress / 4 to do">
        <sue-progress type="circle" :percent="60" :success="{ percent: 30 }" />
      </sue-tooltip>
      <sue-tooltip title="3 done / 3 in progress / 4 to do">
        <sue-progress type="dashboard" :percent="60" :success="{ percent: 30 }" />
      </sue-tooltip>
    </sue-flex>
  </sue-flex>
</template>
```
### 边缘形状
通过设定 `strokeLinecap="butt"` 可以将进度条边缘的形状从闭合的圆形的圆弧调整为断口，详见 [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap)。
```vue
<template>
  <sue-flex vertical gap="small">
    <sue-progress stroke-linecap="butt" :percent="75" />
    <sue-flex wrap gap="small">
      <sue-progress stroke-linecap="butt" type="circle" :percent="75" />
      <sue-progress stroke-linecap="butt" type="dashboard" :percent="75" />
    </sue-flex>
  </sue-flex>
</template>
```
### 自定义进度条渐变色
渐变色封装，`circle` 与 `dashboard` 设置渐变时 `strokeLinecap` 会被忽略。
```vue
<script setup lang="ts">
const twoColors = {
  '0%': '#108ee9',
  '100%': '#87d068',
}

const conicColors = {
  '0%': '#87d068',
  '50%': '#ffe58f',
  '100%': '#ffccc7',
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-progress :percent="99.9" :stroke-color="twoColors" />
    <sue-progress :percent="50" status="active" :stroke-color="{ from: '#108ee9', to: '#87d068' }" />
    <sue-flex gap="small" wrap>
      <sue-progress type="circle" :percent="90" :stroke-color="twoColors" />
      <sue-progress type="circle" :percent="100" :stroke-color="twoColors" />
      <sue-progress type="circle" :percent="93" :stroke-color="conicColors" />
    </sue-flex>
    <sue-flex gap="small" wrap>
      <sue-progress type="dashboard" :percent="90" :stroke-color="twoColors" />
      <sue-progress type="dashboard" :percent="100" :stroke-color="twoColors" />
      <sue-progress type="dashboard" :percent="93" :stroke-color="conicColors" />
    </sue-flex>
  </sue-flex>
</template>
```
### 步骤进度条
带步骤的进度条。
```vue
<script setup lang="ts">
import { green, red } from '@ant-design/colors'
</script>

<template>
  <sue-flex gap="small" vertical>
    <sue-progress :percent="50" :steps="3" />
    <sue-progress :percent="30" :steps="5" />
    <sue-progress :percent="100" :steps="5" size="small" :stroke-color="green[6]" />
    <sue-progress :percent="60" :steps="5" :stroke-color="[green[6]!, green[6]!, red[5]!]" />
  </sue-flex>
</template>
```
### 步骤进度圈
步骤进度圈，支持颜色分段展示，默认间隔为 2px。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const stepsCount = ref(5)
const stepsGap = ref(7)
</script>

<template>
  <div>
    <sue-editable-text :level="5">
      Custom count:
    </sue-editable-text>
    <sue-slider v-model:value="stepsCount" :min="2" :max="10" />
    <sue-editable-text :level="5">
      Custom gap:
    </sue-editable-text>
    <sue-slider v-model:value="stepsGap" :step="4" :min="0" :max="40" />
    <sue-flex wrap gap="middle" style="margin-top: 16px">
      <sue-progress
        type="dashboard"
        :steps="8"
        :percent="50"
        rail-color="rgba(0, 0, 0, 0.06)"
        :stroke-width="20"
      />
      <sue-progress
        type="circle"
        :percent="100"
        :steps="{ count: stepsCount, gap: stepsGap }"
        rail-color="rgba(0, 0, 0, 0.06)"
        :stroke-width="20"
      />
    </sue-flex>
  </div>
</template>
```
### 尺寸
进度条尺寸。
```vue
<template>
  <sue-flex vertical gap="middle">
    <sue-flex vertical gap="small" style="width: 300px">
      <sue-progress :percent="50" />
      <sue-progress :percent="50" size="small" />
      <sue-progress :percent="50" :size="[300, 20]" />
    </sue-flex>
    <sue-flex align="center" wrap :gap="30">
      <sue-progress type="circle" :percent="50" />
      <sue-progress type="circle" :percent="50" size="small" />
      <sue-progress type="circle" :percent="50" :size="20" />
    </sue-flex>
    <sue-flex align="center" wrap :gap="30">
      <sue-progress type="dashboard" :percent="50" />
      <sue-progress type="dashboard" :percent="50" size="small" />
      <sue-progress type="dashboard" :percent="50" :size="20" />
    </sue-flex>
    <sue-flex align="center" wrap :gap="30">
      <sue-progress :steps="3" :percent="50" />
      <sue-progress :steps="3" :percent="50" size="small" />
      <sue-progress :steps="3" :percent="50" :size="20" />
      <sue-progress :steps="3" :percent="50" :size="[20, 30]" />
    </sue-flex>
  </sue-flex>
</template>
```
### 改变进度数值位置
改变进度数值位置，可使用 `percentPosition` 调整，使进度条数值在进度条内部、外部或底部。
```vue
<template>
  <sue-flex gap="small" vertical>
    <sue-progress
      :percent="0"
      :percent-position="{ align: 'center', type: 'inner' }"
      :size="[200, 20]"
      stroke-color="#E6F4FF"
    />
    <sue-progress :percent="10" :percent-position="{ align: 'center', type: 'inner' }" :size="[300, 20]" />
    <sue-progress
      :percent="50"
      :percent-position="{ align: 'start', type: 'inner' }"
      :size="[300, 20]"
      stroke-color="#B7EB8F"
    />
    <sue-progress
      :percent="60"
      :percent-position="{ align: 'end', type: 'inner' }"
      :size="[300, 20]"
      stroke-color="#001342"
    />
    <sue-progress :percent="100" :percent-position="{ align: 'center', type: 'inner' }" :size="[400, 20]" />
    <sue-progress :percent="60" :percent-position="{ align: 'start', type: 'outer' }" />
    <sue-progress :percent="100" :percent-position="{ align: 'start', type: 'outer' }" />
    <sue-progress :percent="60" :percent-position="{ align: 'center', type: 'outer' }" size="small" />
    <sue-progress :percent="100" :percent-position="{ align: 'center', type: 'outer' }" />
  </sue-flex>
</template>
```
### 自定义语义结构样式
通过 `classes` 和 `styles` 传入对象或者函数可以自定义 Progress 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { ProgressProps } from '@sue/design-web-vue'

const classes: ProgressProps['classes'] = {
  root: 'demo-progress-root',
  rail: 'demo-progress-rail',
  track: 'demo-progress-track',
}

const stylesFn: ProgressProps['styles'] = (info) => {
  const percent = info?.props?.percent ?? 0
  const hue = 200 - (200 * percent) / 100
  return {
    track: {
      backgroundImage: `
        linear-gradient(
          to right,
          hsla(${hue}, 85%, 65%, 1),
          hsla(${hue + 30}, 90%, 55%, 0.95)
        )`,
      borderRadius: 8,
      transition: 'all 0.3s ease',
    },
    rail: {
      backgroundColor: 'rgba(0, 0, 0, 0.1)',
      borderRadius: 8,
    },
  } as ProgressProps['styles']
}
</script>

<template>
  <sue-flex vertical gap="large">
    <sue-progress :classes="classes" :styles="stylesFn" :percent="10" />
    <sue-progress :classes="classes" :styles="stylesFn" :percent="20" />
    <sue-progress :classes="classes" :styles="stylesFn" :percent="40" />
    <sue-progress :classes="classes" :styles="stylesFn" :percent="60" />
    <sue-progress :classes="classes" :styles="stylesFn" :percent="80" />
    <sue-progress :classes="classes" :styles="stylesFn" :percent="99" />
  </sue-flex>
</template>

<style>
.demo-progress-root {
  width: 100%;
}

.demo-progress-rail {
  box-shadow: inset 0 0 0 1px rgba(0, 0, 0, 0.04);
}

.demo-progress-track {
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

各类型共用的属性。

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | ProgressClassNamesType | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | ProgressStylesType | - | - |
| rootClass | 根节点 class | string | - | - |
| type | 类型，可选 `line` `circle` `dashboard` | ProgressType | `line` | - |
| percent | 百分比 | number | 0 | - |
| format | 内容的模板函数 | (percent?: number, successPercent?: number) =&gt; any | (percent) =&gt; percent + `%` | - |
| status | 状态，可选：`success` `exception` `normal` `active`(仅限 line) | (typeof ProgressStatuses)[number] | - | - |
| showInfo | 是否显示进度数值或状态图标 | boolean | true | - |
| strokeWidth | - | number | - | - |
| strokeLinecap | 进度条的样式 | 'butt' \| 'square' \| 'round' | `round` | - |
| strokeColor | 进度条的色彩 | string \| string[] \| ProgressGradient | - | - |
| railColor | 未完成的分段的颜色 | string | - | - |
| success | 成功进度条相关配置 | SuccessProps | - | - |
| size | 进度条的尺寸 | number \| [number \| string, number] \| ProgressSize \| &#123; width?: number, height?: number &#125; | `medium` | - |

### `type="line"` {#type-line}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| steps | 进度条总共步数 | number | - | - |
| rounding | 用于四舍五入数值的函数 | (step: number) =&gt; number | Math.round | - |
| strokeColor | 进度条的色彩，传入 object 时为渐变。当有 `steps` 时支持传入一个数组。 | string \| string[] \| ProgressGradient | - | - |
| percentPosition | 进度数值位置，传入对象，`align` 表示数值的水平位置，`type` 表示数值在进度条内部还是外部 | PercentPositionType | &#123; align: 'end', type: 'outer' &#125; | - |

### `type="circle"` {#type-circle}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| steps | 进度条总共步数，传入 object 时，count 指步数，gap 指间隔大小。传 number 类型时，gap 默认为 2。 | number \| &#123; count: number, gap: number &#125; | - | - |
| strokeColor | 圆形进度条线的色彩，传入 object 时为渐变 | string \| ProgressGradient | - | - |
| strokeWidth | 圆形进度条线的宽度，单位是进度条画布宽度的百分比 | number | 6 | - |

### `type="dashboard"` {#type-dashboard}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| steps | 进度条总共步数，传入 object 时，count 指步数，gap 指间隔大小。传 number 类型时，gap 默认为 2。 | number \| &#123; count: number, gap: number &#125; | - | - |
| gapDegree | 仪表盘进度条缺口角度，可取值 0 ~ 295 | number | 75 | - |
| gapPlacement | 仪表盘进度条缺口位置 | GapPlacement | `bottom` | - |
| strokeWidth | 仪表盘进度条线的宽度，单位是进度条画布宽度的百分比 | number | 6 | - |


## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Progress"></ComponentTokenTable>
