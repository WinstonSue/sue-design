# Progress

## When To Use {#when-to-use}

If it will take a long time to complete an operation, you can use `Progress` to show the current progress and status.

- When an operation will interrupt the current interface, or it needs to run in the background for more than 2 seconds.
- When you need to display the completion percentage of an operation.

## Examples {#examples}

### Progress bar
A standard progress bar.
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
### Circular progress bar
A circular progress bar.
```vue
<template>
  <sue-flex gap="small" wrap>
    <sue-progress type="circle" :percent="75" />
    <sue-progress type="circle" :percent="70" status="exception" />
    <sue-progress type="circle" :percent="100" />
  </sue-flex>
</template>
```
### Mini size progress bar
Appropriate for a narrow area.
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
### Responsive circular progress bar
Responsive circular progress bar. When `size` is smaller than 20, progress information will be displayed in Tooltip.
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
### Mini size circular progress bar
A smaller circular progress bar.
```vue
<template>
  <sue-flex wrap gap="small">
    <sue-progress type="circle" :percent="30" :size="80" />
    <sue-progress type="circle" :percent="70" status="exception" :size="80" />
    <sue-progress type="circle" :percent="100" :size="80" />
  </sue-flex>
</template>
```
### Dynamic
A dynamic progress bar is better.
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
### Custom text format
You can set a custom text by setting the `format` prop.
```vue
<template>
  <sue-flex gap="small" wrap>
    <sue-progress type="circle" :percent="75" :format="percent => `${percent} Days`" />
    <sue-progress type="circle" :percent="100" :format="() => 'Done'" />
  </sue-flex>
</template>
```
### Dashboard
By setting `type="dashboard"`, you can get a dashboard style of progress easily.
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
### Progress bar with success segment
Show several parts of progress with different status.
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
### Stroke Linecap
By setting `strokeLinecap="butt"`, you can change the linecaps from `round` to `butt`, see [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) for more information.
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
### Custom line gradient
Gradient encapsulation, `circle` and `dashboard` will ignore `strokeLinecap` when setting gradient.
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
### Progress bar with steps
A progress bar with steps.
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
### Circular progress bar with steps
A circular progress bar that supports steps and color segments, default gap is 2px.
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
### Progress size
The size of progress.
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
### Change progress value position
Change the position of the progress value, you can use `percentPosition` to adjust it so that the progress bar value is inside, outside or at the bottom of the progress bar.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Progress by passing objects or functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### Props

Properties shared by all types.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | ProgressClassNamesType | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | ProgressStylesType | - | - |
| rootClass | Root container class | string | - | - |
| type | To set the type, options: `line` `circle` `dashboard` | ProgressType | `line` | - |
| percent | To set the completion percentage | number | 0 | - |
| format | The template function of the content | (percent?: number, successPercent?: number) =&gt; any | (percent) =&gt; percent + `%` | - |
| status | To set the status of the Progress, options: `success` `exception` `normal` `active`(line only) | (typeof ProgressStatuses)[number] | - | - |
| showInfo | Whether to display the progress value and the status icon | boolean | true | - |
| strokeWidth | - | number | - | - |
| strokeLinecap | To set the style of the progress linecap | 'butt' \| 'square' \| 'round' | `round` | - |
| strokeColor | The color of progress bar | string \| string[] \| ProgressGradient | - | - |
| railColor | The color of unfilled part | string | - | - |
| success | Configs of successfully progress bar | SuccessProps | - | - |
| size | Progress size | number \| [number \| string, number] \| ProgressSize \| &#123; width?: number, height?: number &#125; | `medium` | - |

### `type="line"` {#type-line}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| steps | The total step count | number | - | - |
| rounding | The function to round the value | (step: number) =&gt; number | Math.round | - |
| strokeColor | The color of progress bar, render `linear-gradient` when passing an object, could accept `string[]` when has `steps`. | string \| string[] \| ProgressGradient | - | - |
| percentPosition | Progress value position, passed in object, `align` indicates the horizontal position of the value, `type` indicates whether the value is inside or outside the progress bar | PercentPositionType | &#123; align: 'end', type: 'outer' &#125; | - |

### `type="circle"` {#type-circle}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| steps | The total step count. When passing an object, `count` refers to the number of steps, and `gap` refers to the distance between them. When passing number, the default value for `gap` is 2. | number \| &#123; count: number, gap: number &#125; | - | - |
| strokeColor | The color of circular progress, render gradient when passing an object | string \| ProgressGradient | - | - |
| strokeWidth | To set the width of the circular progress, unit: percentage of the canvas width | number | 6 | - |

### `type="dashboard"` {#type-dashboard}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| steps | The total step count. When passing an object, `count` refers to the number of steps, and `gap` refers to the distance between them. When passing number, the default value for `gap` is 2. | number \| &#123; count: number, gap: number &#125; | - | - |
| gapDegree | The gap degree of half circle, 0 ~ 295 | number | 75 | - |
| gapPlacement | The gap placement, options: `top` `bottom` `start` `end` | GapPlacement | `bottom` | - |
| strokeWidth | To set the width of the dashboard progress, unit: percentage of the canvas width | number | 6 | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>


## Design Token {#design-token}

<ComponentTokenTable component="Progress"></ComponentTokenTable>
