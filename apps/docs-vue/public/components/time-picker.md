# TimePicker

## When To Use

By clicking the input box, you can select a time from a popup panel.

## Examples

### Basic
Click `TimePicker`, and then we could select or input a time in panel.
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
### Under Control
`value` and `onChange` should be used together,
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
### Value Format
Use `valueFormat` to define the time value format. With it, `v-model:value` can directly use string values.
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
### Three Sizes
The input box comes in three sizes: large, medium and small. Large is used in the form, while the medium size is the default.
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
### Need Confirm
TimePicker will automatically determine whether to show a confirm button according to the `picker` property. You can also set the `needConfirm` property to determine whether to show a confirm button. When `needConfirm` is set, the user must click the confirm button to complete the selection. Otherwise, the selection will be submitted when the picker loses focus or select a time.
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
### disabled
A disabled state of the `TimePicker`.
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
### Hour and minute
While part of `format` is omitted, the corresponding column in panel will disappear, too.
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
### interval option
Show stepped options by `hourStep` `minuteStep` `secondStep`.
```vue
<script setup lang="ts">
</script>

<template>
  <sue-time-picker :minute-step="15" :second-step="10" :hour-step="1" />
</template>
```
### Addon
Render addon contents to time picker panel's bottom.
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
### 12 hours
TimePicker of 12 hours format, with default format `h:mm:ss a`.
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
### Change on scroll
Use `changeOnScroll` and `needConfirm` to change the value when scrolling.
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
### Time Range Picker
Use time range picker with `TimePicker.RangePicker`.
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
### Variants
Variants of TimePicker, there are four variants: `outlined` `filled` `borderless` and `underlined`.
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
### Status
Add status to TimePicker with `status`, which could be `error` or `warning`.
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
### Prefix and Suffix
Custom `prefix` and `suffixIcon`.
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
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of TimePicker by passing objects/functions through `classes` and `styles`.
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

Common props ref：[Common props](/docs/vue/common-props)

### TimePicker

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Customize clear icon | boolean \| \{ clearIcon?: VueNode \} | true | 5.8.0: Support object type |
| cellRender | Custom rendering function for picker cells | (current: number, info: \{ originNode: VueNode, today: dayjs, range?: 'start' \| 'end', subType: 'hour' \| 'minute' \| 'second' \| 'meridiem' \}) => VueNode | - | 5.4.0 |
| changeOnScroll | Trigger selection when scroll the column | boolean | false | 5.14.0 |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: \{ props \})=> Record<[SemanticDOM](#semantic-dom), string> | - |  |
| defaultValue | To set default time | [dayjs](http://day.js.org/) | - |  |
| disabled | Determine whether the TimePicker is disabled | boolean | false |  |
| disabledTime | To specify the time that cannot be selected | [DisabledTime](#disabledtime) | - | 4.19.0 |
| format | To set the time format | string | `HH:mm:ss` |  |
| valueFormat | Set the binding value format. After setting, `value`, `defaultValue`, and `v-model:value` can use formatted strings, and `change` returns strings in the same format. Demo: [Value Format](#time-picker-demo-value-format) | string | - |  |
| getPopupContainer | To set the container of the floating layer, while the default is to create a div element in body | function(trigger) | - |  |
| hideDisabledOptions | Whether hide the options that can not be selected | boolean | false |  |
| hourStep | Interval between hours in picker | number | 1 |  |
| inputReadOnly | Set the `readonly` attribute of the input tag (avoids virtual keyboard on touch devices) | boolean | false |  |
| minuteStep | Interval between minutes in picker | number | 1 |  |
| needConfirm | Need click confirm button to trigger value change | boolean | - | 5.14.0 |
| open | Whether to popup panel | boolean | false |  |
| placeholder | Display when there's no value | string \| \[string, string] | `Select a time` |  |
| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft |  |
| ~~popupStyle~~ | The style of panel, please use `styles.popup` instead | CSSProperties | - |  |
| prefix | The custom prefix | VueNode | - | 5.22.0 |
| previewValue | When the user selects the time hover option, the value of the input field undergoes a temporary change | false \| hover | hover | 6.0.0 |
| renderExtraFooter | Called from time picker panel to render some addon to its bottom | () => VueNode | - |  |
| secondStep | Interval between seconds in picker | number | 1 |  |
| showNow | Whether to show `Now` button on panel | boolean | - | 4.4.0 |
| size | To determine the size of the input box, the height of `large` and `small`, are 40px and 24px respectively, while medium size is 32px | `large` \| `medium` \| `small` | - |  |
| status | Set validation status | 'error' \| 'warning' \| 'success' \| 'validating' | - | 4.19.0 |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: \{ props \})=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  |
| suffixIcon | The custom suffix icon | VueNode | - |  |
| use12Hours | Display as 12 hours format, with default format `h:mm:ss a` | boolean | false |  |
| value | To set time, support `v-model:value` | [dayjs](http://day.js.org/) | - |  |
| variant | Variants of picker | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | 5.13.0 \| `underlined`: 5.24.0 |
| onChange | A callback function, can be executed when the selected time is changing | function(time: dayjs, timeString: string): void | - |  |
| onOpenChange | A callback function which will be called while panel opening/closing | (open: boolean) => void | - |  |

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

Note: `disabledMilliseconds` is added in `5.14.0`.

## Methods

| Name    | Description  | Version |
| ------- | ------------ | ------- |
| blur()  | Remove focus |         |
| focus() | Get focus    |         |

### RangePicker

Same props from [RangePicker](/components/date-picker/#rangepicker) of DatePicker. And includes additional props:

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| disabledTime | To specify the time that cannot be selected | [RangeDisabledTime](#rangedisabledtime) | - | 4.19.0 |
| order | Order start and end time | boolean | true | 4.1.0 |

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

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="DatePicker"></ComponentTokenTable>

## FAQ

- [How to use TimePicker with customize date library like dayjs](/docs/vue/use-custom-date-library#timepicker)
