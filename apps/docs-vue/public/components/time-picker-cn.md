# TimePicker

## 何时使用 {#when-to-use}

当用户需要输入一个时间，可以点击标准输入框，弹出时间面板进行选择。

## 代码演示 {#examples}

### 基本
点击 TimePicker，然后可以在浮层中选择或者输入某一时间。
```vue
<script setup lang="ts">
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { shallowRef } from 'vue'

dayjs.extend(customParseFormat)

const value = shallowRef()

function onChange(time: any, timeString: string) {
  console.log(time, timeString)
}
</script>

<template>
  <sue-time-picker
    v-model:value="value"
    @change="onChange"
  />
</template>
```
### 受控组件
value 和 onChange 需要配合使用。
```vue
<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import { shallowRef } from 'vue'

const value = shallowRef<Dayjs>()
</script>

<template>
  <sue-time-picker v-model:value="value" />
</template>
```
### 值格式化
通过 `valueFormat` 指定时间值的格式。设置后，`v-model:value` 可以直接使用字符串值。
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const singleValue = shallowRef<string | null>('12:08:23')
const rangeValue = shallowRef<[string | null, string | null] | null>(['09:30:00', '18:00:00'])
</script>

<template>
  <sue-space vertical :size="12">
    <sue-space>
      <sue-time-picker
        v-model:value="singleValue"
        value-format="HH:mm:ss"
        format="HH:mm:ss"
        allow-clear
      />
      <span>value: {{ singleValue ?? 'null' }}</span>
    </sue-space>

    <sue-space>
      <sue-time-range-picker
        v-model:value="rangeValue"
        value-format="HH:mm:ss"
        format="HH:mm:ss"
        allow-clear
      />
      <span>value: {{ rangeValue ? `${rangeValue[0]} ~ ${rangeValue[1]}` : 'null' }}</span>
    </sue-space>
  </sue-space>
</template>
```
### 三种大小
三种大小的输入框，大的用在表单中，中的为默认。
```vue
<script setup lang="ts">
import dayjs from 'dayjs'

const defaultValue = dayjs('12:08:23', 'HH:mm:ss')
</script>

<template>
  <sue-space wrap>
    <sue-time-picker :default-value="defaultValue" size="large" />
    <sue-time-picker :default-value="defaultValue" />
    <sue-time-picker :default-value="defaultValue" size="small" />
  </sue-space>
</template>
```
### 选择确认
TimePicker 默认会根据 `picker` 的交互行为，自动选择是否需要确认按钮。你也可以通过 `needConfirm` 属性来手动设置是否需要确认按钮。当有 `needConfirm` 时，用户始终需要点击确认按钮才能完成选择。反之，则会在选择或者失去焦点时提交。
```vue
<script setup lang="ts">
function onChange(time: any, timeString: string) {
  console.log(time, timeString)
}
</script>

<template>
  <sue-time-picker need-confirm @change="onChange" />
</template>
```
### 禁用
禁用时间选择。
```vue
<script setup lang="ts">
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)
const defaultValue = dayjs('12:08:23', 'HH:mm:ss')
</script>

<template>
  <sue-time-picker :default-value="defaultValue" disabled />
</template>
```
### 选择时分
TimePicker 浮层中的列会随着 `format` 变化，当略去 `format` 中的某部分时，浮层中对应的列也会消失。
```vue
<script setup lang="ts">
import dayjs from 'dayjs'

const format = 'HH:mm'
const defaultValue = dayjs('12:08', format)
</script>

<template>
  <sue-time-picker :default-value="defaultValue" :format="format" />
</template>
```
### 步长选项
可以使用 `hourStep` `minuteStep` `secondStep` 按步长展示可选的时分秒。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-time-picker :minute-step="15" :second-step="10" :hour-step="1" />
</template>
```
### 附加内容
在 TimePicker 选择框底部显示自定义的内容。
```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)

function handleOpenChange(val: boolean) {
  open.value = val
}

function handleClose() {
  open.value = false
}
</script>

<template>
  <sue-time-picker
    :open="open"
    @open-change="handleOpenChange"
  >
    <template #renderExtraFooter>
      <sue-button size="small" type="primary" @click="handleClose">
        OK
      </sue-button>
    </template>
  </sue-time-picker>
</template>
```
### 12 小时制
12 小时制的时间选择器，默认的 format 为 `h:mm:ss a`。
```vue
<script setup lang="ts">
function onChange(time: any, timeString: string) {
  console.log(time, timeString)
}
</script>

<template>
  <sue-space wrap>
    <sue-time-picker use12-hours @change="onChange" />
    <sue-time-picker use12-hours format="h:mm:ss A" @change="onChange" />
    <sue-time-picker use12-hours format="h:mm a" @change="onChange" />
  </sue-space>
</template>
```
### 滚动即改变
通过 `changeOnScroll` 与 `needConfirm` 使其滚动时改变数值。
```vue
<script setup lang="ts">
function onChange(time: any, timeString: string) {
  console.log(time, timeString)
}
</script>

<template>
  <sue-time-picker change-on-scroll :need-confirm="false" @change="onChange" />
</template>
```
### 范围选择器
通过 `TimePicker.RangePicker` 使用时间范围选择器。
```vue
<script setup lang="ts">
import dayjs from 'dayjs'

const format = 'HH:mm:ss'
const defaultValue = [dayjs('12:08:23', 'HH:mm:ss'), dayjs('12:08:23', 'HH:mm:ss')]
</script>

<template>
  <sue-time-range-picker :default-value="defaultValue" :format="format" />
</template>
```
### 形态变体
TimePicker 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-flex vertical :gap="12">
    <sue-flex :gap="8">
      <sue-time-picker placeholder="Outlined" />
      <sue-time-range-picker :placeholder="['Outlined Start', 'Outlined End']" />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-time-picker variant="filled" placeholder="Filled" />
      <sue-time-range-picker variant="filled" :placeholder="['Filled Start', 'Filled End']" />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-time-picker variant="borderless" placeholder="Borderless" />
      <sue-time-range-picker variant="borderless" :placeholder="['Borderless Start', 'Borderless End']" />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-time-picker variant="underlined" placeholder="Underlined" />
      <sue-time-range-picker variant="underlined" :placeholder="['Underlined Start', 'Underlined End']" />
    </sue-flex>
  </sue-flex>
</template>
```
### 自定义状态
使用 `status` 为 TimePicker 添加状态，可选 `error` 或者 `warning`。
```vue
<script setup lang="ts">
</script>

<template>
  <sue-space vertical>
    <sue-time-picker status="error" />
    <sue-time-picker status="warning" />
    <sue-time-range-picker status="error" />
    <sue-time-range-picker status="warning" />
  </sue-space>
</template>
```
### 前后缀
自定义前缀 `prefix` 和后缀图标 `suffixIcon`。
```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

const defaultOpenValue = dayjs('00:00:00', 'HH:mm:ss')

function onChange(time: any, timeString: string) {
  console.log(time, timeString)
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-time-picker
      :default-open-value="defaultOpenValue"
      @change="onChange"
    >
      <template #suffixIcon>
        <SmileOutlined />
      </template>
    </sue-time-picker>
    <sue-time-picker>
      <template #prefix>
        <SmileOutlined />
      </template>
    </sue-time-picker>
    <sue-time-range-picker>
      <template #prefix>
        <SmileOutlined />
      </template>
    </sue-time-range-picker>
  </sue-space>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 TimePicker 的[语义化结构](#semantic-dom)样式。
```vue
<script setup lang="ts">
import type { TimePickerProps } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { useToken } = theme
const { token } = useToken()

const customClasses = {
  root: 'custom-timepicker-root',
}

const stylesObject: TimePickerProps['styles'] = {
  root: {
    borderColor: '#d9d9d9',
  },
}

const stylesFn: TimePickerProps['styles'] = (info) => {
  if (info.props.size === 'large') {
    return {
      root: {
        borderColor: '#722ed1',
      },
      suffix: {
        color: '#722ed1',
      },
      popup: {
        container: { border: '1px solid #722ed1', borderRadius: '8px' },
      },
    }
  }
  return {}
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-time-picker :classes="customClasses" :styles="stylesObject" placeholder="Object" />
    <sue-time-picker :classes="customClasses" :styles="stylesFn" placeholder="Function" size="large" />
  </sue-flex>
</template>

<style scoped>
.custom-timepicker-root {
  border: 1px solid v-bind('token.colorPrimary');
  width: 150px;
}
</style>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### TimePicker

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 自定义清除按钮 | boolean \| \{ clearIcon?: VueNode \} | true | 5.8.0: 支持对象类型 |
| cellRender | 自定义单元格的内容 | (current: number, info: \{ originNode: VueNode, today: dayjs, range?: 'start' \| 'end', subType: 'hour' \| 'minute' \| 'second' \| 'meridiem' \}) => VueNode | - | 5.4.0 |
| changeOnScroll | 在滚动时改变选择值 | boolean | false | 5.14.0 |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: \{ props \})=> Record<[SemanticDOM](#semantic-dom), string> | - |  |
| defaultValue | 默认时间 | [dayjs](http://day.js.org/) | - |  |
| disabled | 禁用全部操作 | boolean | false |  |
| disabledTime | 不可选择的时间 | [DisabledTime](#disabledtime) | - | 4.19.0 |
| format | 展示的时间格式 | string | `HH:mm:ss` |  |
| valueFormat | 设置绑定值的格式。设置后 `value`、`defaultValue`、`v-model:value` 可使用格式化字符串，`change` 返回同格式字符串。示例：[值格式化](#time-picker-demo-value-format) | string | - |  |
| getPopupContainer | 定义浮层的容器，默认为 body 上新建 div | function(trigger) | - |  |
| hideDisabledOptions | 隐藏禁止选择的选项 | boolean | false |  |
| hourStep | 小时选项间隔 | number | 1 |  |
| inputReadOnly | 设置输入框为只读（避免在移动设备上打开虚拟键盘） | boolean | false |  |
| minuteStep | 分钟选项间隔 | number | 1 |  |
| needConfirm | 是否需要确认按钮，为 `false` 时失去焦点即代表选择 | boolean | - | 5.14.0 |
| open | 面板是否打开 | boolean | false |  |
| placeholder | 没有值的时候显示的内容 | string \| \[string, string] | `请选择时间` |  |
| placement | 选择框弹出的位置 | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft |  |
| ~~popupStyle~~ | 弹出层样式对象, 请使用 `styles.popup` 替换 | object | - |  |
| prefix | 自定义前缀 | VueNode | - | 5.22.0 |
| previewValue | 当用户选择时间悬停选项时，输入字段的值会发生临时更改 | false \| hover | hover | 6.0.0 |
| renderExtraFooter | 选择框底部显示自定义的内容 | () => VueNode | - |  |
| secondStep | 秒选项间隔 | number | 1 |  |
| showNow | 面板是否显示“此刻”按钮 | boolean | - | 4.4.0 |
| size | 输入框大小，`large` 高度为 40px，`small` 为 24px，medium 为 32px | `large` \| `medium` \| `small` | - |  |
| status | 设置校验状态 | 'error' \| 'warning' | - | 4.19.0 |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: \{ props \})=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  |
| suffixIcon | 自定义的选择框后缀图标 | VueNode | - |  |
| use12Hours | 使用 12 小时制，为 true 时 `format` 默认为 `h:mm:ss a` | boolean | false |  |
| value | 当前时间，支持 `v-model:value` | [dayjs](http://day.js.org/) | - |  |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | 5.13.0 \| `underlined`: 5.24.0 |
| onChange | 时间发生变化的回调 | function(time: dayjs, timeString: string): void | - |  |
| onOpenChange | 面板打开/关闭时的回调 | (open: boolean) => void | - |  |

#### DisabledTime

```typescript
type DisabledTime = (now: Dayjs) => {
  disabledHours?: () => number[]
  disabledMinutes?: (selectedHour: number) => number[]
  disabledSeconds?: (selectedHour: number, selectedMinute: number) => number[]
  disabledMilliseconds?: (
    selectedHour: number,
    selectedMinute: number,
    selectedSecond: number,
  ) => number[]
}
```

注意：`disabledMilliseconds` 为 `5.14.0` 新增。

## 方法

| 名称    | 描述     | 版本 |
| ------- | -------- | ---- |
| blur()  | 移除焦点 |      |
| focus() | 获取焦点 |      |

## RangePicker

属性与 DatePicker 的 [RangePicker](/components/date-picker-cn#rangepicker) 相同。还包含以下属性：

| 参数         | 说明                 | 类型                                    | 默认值 | 版本   |
| ------------ | -------------------- | --------------------------------------- | ------ | ------ |
| disabledTime | 不可选择的时间       | [RangeDisabledTime](#rangedisabledtime) | -      | 4.19.0 |
| order        | 始末时间是否自动排序 | boolean                                 | true   | 4.1.0  |

### RangeDisabledTime

```typescript
type RangeDisabledTime = (
  now: Dayjs,
  type = 'start' | 'end',
) => {
  disabledHours?: () => number[]
  disabledMinutes?: (selectedHour: number) => number[]
  disabledSeconds?: (selectedHour: number, selectedMinute: number) => number[]
}
```

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="DatePicker"></ComponentTokenTable>

## FAQ

- [如何在 TimePicker 中使用自定义日期库（如 Moment.js ）](/docs/vue/use-custom-date-library#timepicker)
