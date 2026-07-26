# Statistic

## When To Use {#when-to-use}

- When want to highlight some data.
- When want to display statistic data with description.

## Examples {#examples}

### Basic
Simplest Usage.
```vue
<template>
  <sue-row :gutter="16">
    <sue-col :span="12">
      <sue-statistic title="Active Users" :value="112893" />
    </sue-col>
    <sue-col :span="12">
      <sue-statistic title="Account Balance (CNY)" :value="112893" :precision="2" />
      <sue-button style="margin: 16px" type="primary">
        Recharge
      </sue-button>
    </sue-col>
    <sue-col :span="12">
      <sue-statistic title="Active Users" :value="112893" loading />
    </sue-col>
  </sue-row>
</template>
```
### Unit
Add unit through `prefix` and `suffix`.
```vue
<script lang="ts" setup>
import { LikeOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-row :gutter="16">
    <sue-col :span="12">
      <sue-statistic title="Feedback" :value="1128">
        <template #prefix>
          <LikeOutlined />
        </template>
      </sue-statistic>
    </sue-col>
    <sue-col :span="12">
      <sue-statistic title="Unmerged" :value="93" suffix="/ 100" />
    </sue-col>
  </sue-row>
</template>
```
### In Card
Display statistic data in Card.
```vue
<script setup lang="ts">
import { ArrowDownOutlined, ArrowUpOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-row :gutter="16">
    <sue-col :span="12">
      <sue-card variant="borderless">
        <sue-statistic title="Active" :value="11.28" :precision="2" :styles="{ content: { color: '#3f8600' } }" suffix="%">
          <template #prefix>
            <ArrowUpOutlined />
          </template>
        </sue-statistic>
      </sue-card>
    </sue-col>
    <sue-col :span="12">
      <sue-card variant="borderless">
        <sue-statistic title="Idle" :value="9.3" :precision="2" :styles="{ content: { color: '#cf1322' } }" suffix="%">
          <template #prefix>
            <ArrowDownOutlined />
          </template>
        </sue-statistic>
      </sue-card>
    </sue-col>
  </sue-row>
</template>
```
### Timer
Timer component.
```vue
<script setup lang="ts">
const deadline = Date.now() + 1000 * 60 * 60 * 24 * 2 + 1000 * 30 // Dayjs is also OK
const before = Date.now() - 1000 * 60 * 60 * 24 * 2 + 1000 * 30
const tenSecondsLater = Date.now() + 10 * 1000

function onFinish() {
  console.log('finished!')
}
function onChange(val?: number) {
  if (typeof val === 'number' && 4.95 * 1000 < val && val < 5 * 1000) {
    console.log('changed!')
  }
}
</script>

<template>
  <sue-row :gutter="16">
    <sue-col :span="12">
      <sue-statistic-timer type="countdown" :value="deadline" @finish="onFinish" />
    </sue-col>
    <sue-col :span="12">
      <sue-statistic-timer type="countdown" title="Million Seconds" :value="deadline" format="HH:mm:ss:SSS" />
    </sue-col>
    <sue-col :span="12">
      <sue-statistic-timer
        type="countdown" title="Countdown" :value="tenSecondsLater"
        @change="onChange"
      />
    </sue-col>
    <sue-col :span="12">
      <sue-statistic-timer type="countup" title="Countup" :value="before" @change="onChange" />
    </sue-col>
    <sue-col :span="24" style="margin-top: 32px">
      <sue-statistic-timer
        type="countdown"
        title="Day Level (Countdown)"
        :value="deadline"
        format="D 天 H 时 m 分 s 秒"
      />
    </sue-col>
    <sue-col :span="24" style="margin-top: 32px">
      <sue-statistic-timer
        type="countup"
        title="Day Level (Countup)"
        :value="before"
        format="D 天 H 时 m 分 s 秒"
      />
    </sue-col>
  </sue-row>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of the Statistic by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { StatisticProps } from '@sue/design-web-vue'
import { ArrowDownOutlined, ArrowUpOutlined } from '@sue/design-web-vue'

const classes = {
  root: 'custom-statistic-root',
}
const styleFn: StatisticProps['styles'] = ({ props }) => {
  const numValue = Number(props.value ?? 0)
  const isNegative = Number.isFinite(numValue) && numValue < 0
  if (isNegative) {
    return {
      title: {
        color: '#ff4d4f',
      },
      content: {
        color: '#ff7875',
      },
    } satisfies StatisticProps['styles']
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-statistic
      :value="93241"
      title="Monthly Active Users"
      :classes="classes"
      :styles="{ title: { color: '#1890ff', fontWeight: '600px' }, content: { fontSize: '24px' } }"
      suffix="users"
    >
      <template #prefix>
        <ArrowUpOutlined />
      </template>
    </sue-statistic>

    <sue-statistic
      :value="-18.7"
      title="Yearly Loss"
      :precision="1"
      :classes="classes"
      :styles="styleFn"
      suffix="%"
    >
      <template #prefix>
        <ArrowDownOutlined />
      </template>
    </sue-statistic>
  </sue-flex>
</template>

<style scoped>
.custom-statistic-root {
  border: 2px dashed #ccc;
  padding: 16px;
  border-radius: 8px;
}
</style>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

### Statistic

#### Props {#statistic-props}

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the Statistic component. Supports object or function | StatisticClassNamesType | - | - |
| decimalSeparator | The decimal separator | string | `.` | - |
| formatter | Customize value display logic | (value: number \| string) =&gt; VueNode | - | - |
| groupSeparator | Group separator | string | `,` | - |
| loading | Loading status of Statistic | boolean | false | - |
| precision | The precision of input value | number | - | - |
| prefix | The prefix node of value | VueNode | - | - |
| styles | Customize inline style for each semantic structure inside the Statistic component. Supports object or function | StatisticStylesType | - | - |
| suffix | The suffix node of value | VueNode | - | - |
| title | Display title | VueNode | - | - |
| value | Display value | string \| number | - | - |
| valueStyle | Set value section style | CSSProperties | - | - |

#### Slots {#statistic-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| formatter | Customize value display logic | (value: number \| string) =&gt; VueNode | - |
| prefix | The prefix node of value | () =&gt; VueNode | - |
| suffix | The suffix node of value | () =&gt; VueNode | - |
| title | Display title | () =&gt; VueNode | - |

### Statistic.Timer

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| classes | Customize class for each semantic structure inside the component. Supports object or function | StatisticClassNamesType | - | - |
| format | Format as [dayjs](https://day.js.org/) | string | `HH:mm:ss` | - |
| prefix | The prefix node of value | VueNode | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function | StatisticStylesType | - | - |
| suffix | The suffix node of value | VueNode | - | - |
| title | Display title | VueNode | - | - |
| type | Timer type, countdown or countup | `countdown` \| `countup` | - | - |
| value | Set target time | number | - | - |
| valueStyle | Set value section style | CSSProperties | - | - |

#### Events {#timer-events}

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Trigger when time's changing | (value: number) =&gt; void | - |
| finish | Trigger when time's up, only to be called when type is `countdown` | () =&gt; void | - |

#### Slots {#timer-slots}

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| prefix | The prefix node of value | () =&gt; VueNode | - |
| suffix | The suffix node of value | () =&gt; VueNode | - |
| title | Display title | () =&gt; VueNode | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token {#design-token}

<ComponentTokenTable component="Statistic"></ComponentTokenTable>
