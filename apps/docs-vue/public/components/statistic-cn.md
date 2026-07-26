# Statistic

## 何时使用 {#when-to-use}

- 当需要突出某个或某组数字时。
- 当需要展示带描述的统计类数据时使用。

## 示例 {#examples}

### 基本
简单的展示。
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
### 单位
通过前缀和后缀添加单位。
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
### 在卡片中使用
在卡片中展示统计数值。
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
### 计时器
计时器组件。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Statistic 的[语义化结构](#semantic-dom)样式。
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

通用属性参考：[通用属性](/docs/vue/common-props)

### Statistic

#### 属性 {#statistic-props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义 Statistic 组件内部各语义化结构的 class，支持对象或函数 | StatisticClassNamesType | - | - |
| decimalSeparator | 设置小数点 | string | `.` | - |
| formatter | 自定义数值展示 | (value: number \| string) =&gt; VueNode | - | - |
| groupSeparator | 设置千分位标识符 | string | `,` | - |
| loading | 数值是否加载中 | boolean | false | - |
| precision | 数值精度 | number | - | - |
| prefix | 设置数值的前缀 | VueNode | - | - |
| styles | 用于自定义 Statistic 组件内部各语义化结构的行内 style，支持对象或函数 | StatisticStylesType | - | - |
| suffix | 设置数值的后缀 | VueNode | - | - |
| title | 数值的标题 | VueNode | - | - |
| value | 数值内容 | string \| number | - | - |
| valueStyle | 设置数值区域的样式 | CSSProperties | - | - |

#### 插槽 {#statistic-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| formatter | 自定义数值展示 | (value: number \| string) =&gt; VueNode | - |
| prefix | 设置数值的前缀 | () =&gt; VueNode | - |
| suffix | 设置数值的后缀 | () =&gt; VueNode | - |
| title | 数值的标题 | () =&gt; VueNode | - |

### Statistic.Timer

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | StatisticClassNamesType | - | - |
| format | 格式化倒计时展示，参考 [dayjs](https://day.js.org/) | string | `HH:mm:ss` | - |
| prefix | 设置数值的前缀 | VueNode | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | StatisticStylesType | - | - |
| suffix | 设置数值的后缀 | VueNode | - | - |
| title | 数值的标题 | VueNode | - | - |
| type | 计时类型，正计时或者倒计时 | `countdown` \| `countup` | - | - |
| value | 目标时间 | number | - | - |
| valueStyle | 设置数值区域的样式 | CSSProperties | - | - |

#### 事件 {#timer-events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 倒计时时间变化时触发 | (value: number) =&gt; void | - |
| finish | 倒计时完成时触发，指定为 `countup` 此属性不生效 | () =&gt; void | - |

#### 插槽 {#timer-slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| prefix | 设置数值的前缀 | () =&gt; VueNode | - |
| suffix | 设置数值的后缀 | () =&gt; VueNode | - |
| title | 数值的标题 | () =&gt; VueNode | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Statistic"></ComponentTokenTable>
