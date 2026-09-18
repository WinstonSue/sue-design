# DatePicker

## When To Use
By clicking the input box, you can select a date from a popup calendar.

## Examples

### Basic
Basic use case. Users can select or input a date in a panel.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const date = shallowRef()
const week = shallowRef()
const month = shallowRef()
const year = shallowRef()
const quarter = shallowRef()
</script>

<template>
  <sue-space vertical>
    <sue-date-picker v-model:value="date" />
    <sue-date-picker v-model:value="week" picker="week" />
    <sue-date-picker v-model:value="month" picker="month" />
    <sue-date-picker v-model:value="quarter" picker="quarter" />
    <sue-date-picker v-model:value="year" picker="year" />
  </sue-space>
</template>
```
### Range Picker
Set range picker type by `picker` prop.
```vue
<script lang="ts" setup>
import { shallowRef } from 'vue'

const date = shallowRef()
const week = shallowRef()
const month = shallowRef()
const quarter = shallowRef()
const year = shallowRef()
</script>

<template>
  <sue-space vertical :size="12">
    <sue-range-picker v-model:value="date" />
    <sue-range-picker v-model:value="date" show-time />
    <sue-range-picker v-model:value="week" picker="week" />
    <sue-range-picker v-model:value="month" picker="month" />
    <sue-range-picker v-model:value="quarter" picker="quarter" />
    <sue-range-picker
      :id="{ start: 'startInput', end: 'endInput' }"
      v-model:value="year"
      picker="year"
      @focus="(_, info) => {
        console.log('Focus:', info.range)
      }"
      @blur="(_, info) => {
        console.log('Blur:', info.range)
      }"
    />
  </sue-space>
</template>
```
### Multiple
Multiple selections. Does not support `showTime` and `picker="time"`.
```vue
<script setup lang="ts">
import type { DatePickerEmits } from '@sue/design-web-vue/date-picker/generatePicker/generateSinglePicker.tsx'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { shallowRef } from 'vue'

const defaultValue = [dayjs('2000-01-01'), dayjs('2000-01-03'), dayjs('2000-01-05')]
const smallValue = shallowRef([...defaultValue])
const middleValue = shallowRef([...defaultValue])
const largeValue = shallowRef([...defaultValue])

const handleChange: DatePickerEmits<Dayjs>['change'] = (date, dateString) => {
  console.log(date, dateString)
}
</script>

<template>
  <sue-flex vertical gap="small">
    <sue-date-picker
      v-model:value="smallValue"
      multiple
      size="small"
      max-tag-count="responsive"
      @change="handleChange"
    />
    <sue-date-picker
      v-model:value="middleValue"
      multiple
      max-tag-count="responsive"
      @change="handleChange"
    />
    <sue-date-picker
      v-model:value="largeValue"
      multiple
      size="large"
      max-tag-count="responsive"
      @change="handleChange"
    />
  </sue-flex>
</template>
```
### Need Confirm
DatePicker will automatically determine whether to show a confirm button according to the `picker` property. You can also set the `needConfirm` property to determine whether to show a confirm button. When `needConfirm` is set, the user must click the confirm button to complete the selection. Otherwise, the selection will be submitted when the picker loses focus or selects a date.
```vue
<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import type { Dayjs } from 'dayjs'

const handleChange: DatePickerProps<Dayjs, false>['onChange'] = (date, dateString) => {
  console.log(date, dateString)
}
</script>

<template>
  <sue-date-picker need-confirm @change="handleChange" />
</template>
```
### Switchable picker
Switch in different types of pickers by Select.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

type PickerType = 'time' | 'date' | 'week' | 'month' | 'quarter' | 'year'

const type = shallowRef<PickerType>('time')

const options = [
  { label: 'Time', value: 'time' },
  { label: 'Date', value: 'date' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
  { label: 'Quarter', value: 'quarter' },
  { label: 'Year', value: 'year' },
]

function handleChange(value: any) {
  console.log(value)
}
</script>

<template>
  <sue-space>
    <sue-select v-model:value="type" aria-label="Picker Type" :options="options" />
    <sue-time-picker v-if="type === 'time'" @change="handleChange" />
    <sue-date-picker v-else-if="type === 'date'" @change="handleChange" />
    <sue-date-picker v-else :picker="type" @change="handleChange" />
  </sue-space>
</template>
```
### Date Format
We can set the date format by `format`. When `format` is an array, the input box can be entered in any of the valid formats of the array.
```vue
<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { shallowRef } from 'vue'

const dateFormat = 'YYYY/MM/DD'
const weekFormat = 'MM/DD'
const monthFormat = 'YYYY/MM'

/** Manually entering any of the following formats will perform date parsing */
const dateFormatList = ['DD/MM/YYYY', 'DD/MM/YY', 'DD-MM-YYYY', 'DD-MM-YY']

dayjs.extend(customParseFormat)

const customFormat: DatePickerProps['format'] = value =>
  `custom format: ${value.format(dateFormat)}`

const customWeekStartEndFormat: DatePickerProps['format'] = value =>
  `${dayjs(value).startOf('week').format(weekFormat)} ~ ${dayjs(value)
    .endOf('week')
    .format(weekFormat)}`

const basicValue = shallowRef(dayjs('2015/01/01', dateFormat))
const listValue = shallowRef(dayjs('01/01/2015', dateFormatList[0]))
const monthValue = shallowRef(dayjs('2015/01', monthFormat))
const weekValue = shallowRef(dayjs())
const rangeValue = shallowRef([
  dayjs('2015/01/01', dateFormat),
  dayjs('2015/01/01', dateFormat),
])
const customValue = shallowRef(dayjs('2015/01/01', dateFormat))
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker v-model:value="basicValue" :format="dateFormat" />
    <sue-date-picker v-model:value="listValue" :format="dateFormatList" />
    <sue-date-picker
      v-model:value="monthValue"
      picker="month"
      :format="monthFormat"
    />
    <sue-date-picker v-model:value="weekValue" picker="week" :format="customWeekStartEndFormat" />
    <sue-range-picker
      v-model:value="rangeValue"
      :format="dateFormat"
    />
    <sue-date-picker v-model:value="customValue" :format="customFormat" />
  </sue-space>
</template>
```
### Value Format
Use `valueFormat` to define the date value format. With it, `v-model:value` can directly use string values.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const singleValue = shallowRef<string | null>('2026-02-12')
const rangeValue = shallowRef<[string | null, string | null] | null>(['2026-02-01', '2026-02-12'])
</script>

<template>
  <sue-space vertical :size="12">
    <sue-space>
      <sue-date-picker
        v-model:value="singleValue"
        value-format="YYYY-MM-DD"
        format="YYYY-MM-DD"
        allow-clear
      />
      <span>value: {{ singleValue ?? 'null' }}</span>
    </sue-space>

    <sue-space>
      <sue-range-picker
        v-model:value="rangeValue"
        value-format="YYYY-MM-DD"
        format="YYYY-MM-DD"
        allow-clear
      />
      <span>value: {{ rangeValue ? `${rangeValue[0]} ~ ${rangeValue[1]}` : 'null' }}</span>
    </sue-space>
  </sue-space>
</template>
```
### Choose Time
This property provides an additional time selection. When `showTime` is an Object, its properties will be passed on to the built-in `TimePicker`.
```vue
<script setup lang="ts">
function handleOk(value: any) {
  console.log('onOk: ', value)
}

function handleChange(value: any, dateString: string | string[]) {
  console.log('Selected Time: ', value)
  console.log('Formatted Selected Time: ', dateString)
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker show-time @change="handleChange" @ok="handleOk" />
    <sue-range-picker
      :show-time="{ format: 'HH:mm' }"
      format="YYYY-MM-DD HH:mm"
      @change="handleChange"
      @ok="handleOk"
    />
  </sue-space>
</template>
```
### Mask Format
Align the date format. Switch the selection by arrow keys. Will try to align the date to the last valid date when blur.
```vue
<script setup lang="ts">
function handleChange(date: any, dateString: string | string[]) {
  console.log(date, dateString)
}
</script>

<template>
  <sue-space vertical>
    <sue-date-picker
      :format="{ format: 'YYYY-MM-DD', type: 'mask' }"
      @change="handleChange"
    />
    <sue-date-picker
      :format="{ format: 'YYYY-MM-DD HH:mm:ss', type: 'mask' }"
      @change="handleChange"
    />
  </sue-space>
</template>
```
### Limit Date Range
Limit the range of available dates by using `minDate` and `maxDate`.
```vue
<script setup lang="ts">
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { shallowRef } from 'vue'

dayjs.extend(customParseFormat)

const dateFormat = 'YYYY-MM-DD'
const value = shallowRef(dayjs('2019-09-03', dateFormat))
</script>

<template>
  <sue-date-picker
    v-model:value="value"
    :min-date="dayjs('2019-08-01', dateFormat)"
    :max-date="dayjs('2020-10-31', dateFormat)"
  />
</template>
```
### Disabled
A disabled state of the `DatePicker`. You can also set as array to disable one of input.
```vue
<script setup lang="ts">
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'
import { shallowRef } from 'vue'

dayjs.extend(customParseFormat)

const dateFormat = 'YYYY-MM-DD'
const disabledDateValue = shallowRef(dayjs('2015-06-06', dateFormat))
const disabledMonthValue = shallowRef(dayjs('2015-06', 'YYYY-MM'))
const disabledRangeValue = shallowRef([
  dayjs('2015-06-06', dateFormat),
  dayjs('2015-06-06', dateFormat),
])
const partiallyDisabledRangeValue = shallowRef([
  dayjs('2019-09-03', dateFormat),
  dayjs('2019-11-22', dateFormat),
])
const minMaxValue = shallowRef(dayjs('2019-09-03', dateFormat))
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker v-model:value="disabledDateValue" disabled />
    <sue-date-picker v-model:value="disabledMonthValue" picker="month" disabled />
    <sue-range-picker
      v-model:value="disabledRangeValue"
      disabled
    />
    <sue-range-picker
      v-model:value="partiallyDisabledRangeValue"
      :disabled="[false, true]"
    />
    <sue-date-picker
      v-model:value="minMaxValue"
      :min-date="dayjs('2019-06-01', dateFormat)"
      :max-date="dayjs('2020-06-30', dateFormat)"
    />
  </sue-space>
</template>
```
### Disabled Date &amp; Time
Disable specific dates and times by using `disabledDate` and `disabledTime` respectively, and `disabledTime` only works with `showTime`.
```vue
<script setup lang="ts">
import dayjs from 'dayjs'
import customParseFormat from 'dayjs/plugin/customParseFormat'

dayjs.extend(customParseFormat)

function range(start: number, end: number) {
  const result: number[] = []
  for (let i = start; i < end; i++) {
    result.push(i)
  }
  return result
}

function disabledDate(current: any) {
  return current && current < dayjs().endOf('day')
}

function disabledDateForMonth(current: any) {
  return current && current < dayjs().startOf('month')
}

function disabledDateTime() {
  return {
    disabledHours: () => range(0, 24).splice(4, 20),
    disabledMinutes: () => range(30, 60),
    disabledSeconds: () => [55, 56],
  }
}

function disabledRangeTime(_: any, type: 'start' | 'end') {
  if (type === 'start') {
    return {
      disabledHours: () => range(0, 60).splice(4, 20),
      disabledMinutes: () => range(30, 60),
      disabledSeconds: () => [55, 56],
    }
  }
  return {
    disabledHours: () => range(0, 60).splice(20, 4),
    disabledMinutes: () => range(0, 31),
    disabledSeconds: () => [55, 56],
  }
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker
      format="YYYY-MM-DD HH:mm:ss"
      :disabled-date="disabledDate"
      :disabled-time="disabledDateTime"
      :show-time="{ defaultOpenValue: dayjs('00:00:00', 'HH:mm:ss') }"
    />
    <sue-date-picker picker="month" :disabled-date="disabledDateForMonth" />
    <sue-range-picker :disabled-date="disabledDate" />
    <sue-range-picker
      :disabled-date="disabledDate"
      :disabled-time="disabledRangeTime"
      :show-time="{
        hideDisabledOptions: true,
        defaultOpenValue: [
          dayjs('00:00:00', 'HH:mm:ss'),
          dayjs('11:59:59', 'HH:mm:ss'),
        ],
      }"
      format="YYYY-MM-DD HH:mm:ss"
    />
  </sue-space>
</template>
```
### Allow Empty
Allow empty for the RangePicker. It's useful when you need to keep the "to date".
```vue
<script setup lang="ts">
function handleChange(date: any, dateString: string | string[]) {
  console.log(date, dateString)
}
</script>

<template>
  <sue-range-picker
    :placeholder="['Start Date', 'Till Now']"
    :allow-empty="[false, true]"
    @change="handleChange"
  />
</template>
```
### Select range dates
Using `info.from` of `disabledDate` to limit the dynamic date range selection.
```vue
<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import type { Dayjs } from 'dayjs'

const getYearMonth = (date: Dayjs) => date.year() * 12 + date.month()

const disabled7DaysDate: DatePickerProps['disabledDate'] = (current, { from, type }) => {
  if (from) {
    const minDate = from.add(-6, 'days')
    const maxDate = from.add(6, 'days')

    switch (type) {
      case 'year':
        return current.year() < minDate.year() || current.year() > maxDate.year()
      case 'month':
        return (
          getYearMonth(current) < getYearMonth(minDate)
          || getYearMonth(current) > getYearMonth(maxDate)
        )
      default:
        return Math.abs(current.diff(from, 'days')) >= 7
    }
  }

  return false
}

const disabled6MonthsDate: DatePickerProps['disabledDate'] = (current, { from, type }) => {
  if (from) {
    const minDate = from.add(-5, 'months')
    const maxDate = from.add(5, 'months')

    switch (type) {
      case 'year':
        return current.year() < minDate.year() || current.year() > maxDate.year()
      default:
        return (
          getYearMonth(current) < getYearMonth(minDate)
          || getYearMonth(current) > getYearMonth(maxDate)
        )
    }
  }

  return false
}
</script>

<template>
  <sue-space vertical>
    <sue-editable-text :level="5">
      7 days range
    </sue-editable-text>
    <sue-range-picker :disabled-date="disabled7DaysDate" />

    <sue-editable-text :level="5">
      6 months range
    </sue-editable-text>
    <sue-range-picker picker="month" :disabled-date="disabled6MonthsDate" />
  </sue-space>
</template>
```
### Preset Ranges
We can set preset ranges to RangePicker to improve user experience. Since `5.8.0`, preset value supports callback function.
```vue
<script setup lang="ts">
import type { RangePickerProps } from '@sue/design-web-vue'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { h } from 'vue'

const rangePresets: RangePickerProps['presets'] = [
  { label: 'Last 7 Days', value: [dayjs().add(-7, 'd'), dayjs()] },
  { label: 'Last 14 Days', value: [dayjs().add(-14, 'd'), dayjs()] },
  { label: 'Last 30 Days', value: [dayjs().add(-30, 'd'), dayjs()] },
  { label: 'Last 90 Days', value: [dayjs().add(-90, 'd'), dayjs()] },
]

function handleChange(date: Dayjs | null) {
  if (date) {
    console.log('Date: ', date)
  }
  else {
    console.log('Clear')
  }
}

function handleRangeChange(dates: null | (Dayjs | null)[], dateStrings: string[]) {
  if (dates) {
    console.log('From: ', dates[0], ', to: ', dates[1])
    console.log('From: ', dateStrings[0], ', to: ', dateStrings[1])
  }
  else {
    console.log('Clear')
  }
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker
      :presets="[
        { label: 'Yesterday', value: dayjs().add(-1, 'd') },
        { label: 'Last Week', value: dayjs().add(-7, 'd') },
        { label: 'Last Month', value: dayjs().add(-1, 'month') },
      ]"
      @change="handleChange"
    />
    <sue-range-picker :presets="rangePresets" @change="handleRangeChange" />
    <sue-range-picker
      :presets="[
        {
          label: h('span', { 'aria-label': 'Current Time to End of Day' }, 'Now ~ EOD'),
          value: () => [dayjs(), dayjs().endOf('day')],
        },
        ...rangePresets,
      ]"
      show-time
      format="YYYY/MM/DD HH:mm:ss"
      @change="handleRangeChange"
    />
  </sue-space>
</template>
```
### Extra Footer
Render extra footer in panel for customized requirements.
```vue
<template>
  <sue-space vertical :size="12">
    <sue-date-picker>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-date-picker>
    <sue-date-picker show-time>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-date-picker>
    <sue-range-picker>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-range-picker>
    <sue-range-picker show-time>
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-range-picker>
    <sue-date-picker picker="month">
      <template #renderExtraFooter>
        extra footer
      </template>
    </sue-date-picker>
  </sue-space>
</template>
```
### Three Sizes
The input box comes in three sizes: small, medium and large. The `medium` size will be used if `size` is omitted.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

type SizeType = 'large' | 'medium' | 'small'

const size = shallowRef<SizeType>('medium')
</script>

<template>
  <sue-space vertical :size="12">
    <sue-radio-group v-model:value="size">
      <sue-radio-button value="large">
        Large
      </sue-radio-button>
      <sue-radio-button value="medium">
      medium
    </sue-radio-button>
      <sue-radio-button value="small">
        Small
      </sue-radio-button>
    </sue-radio-group>
    <sue-date-picker :size="size" />
    <sue-date-picker :size="size" picker="month" />
    <sue-range-picker :size="size" />
    <sue-date-picker :size="size" picker="week" />
  </sue-space>
</template>
```
### Customized Cell Rendering
We can customize the rendering of the cells in the calendar by providing a `cellRender` slot to `DatePicker`.
```vue
<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const { token } = theme.useToken()
const highlightStyle = {
  border: `1px solid ${token.value.colorPrimary}`,
  borderRadius: '50%',
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker>
      <template #cellRender="{ current, info }">
        <component :is="info.originNode" v-if="info.type !== 'date'" />
        <div v-else class="ant-picker-cell-inner" :style="current.date() === 1 ? highlightStyle : {}">
          {{ current.date() }}
        </div>
      </template>
    </sue-date-picker>
    <sue-range-picker>
      <template #cellRender="{ current, info }">
        <component :is="info.originNode" v-if="info.type !== 'date'" />
        <div v-else class="ant-picker-cell-inner" :style="current.date() === 1 ? highlightStyle : {}">
          {{ current.date() }}
        </div>
      </template>
    </sue-range-picker>
  </sue-space>
</template>
```
### Customize Panel
Replace panel with `components`.
```vue
<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import type { PropType } from 'vue'
import dayjs from 'dayjs'
import { computed, defineComponent, h, ref, resolveComponent, watch } from 'vue'

const MyDatePanel = defineComponent({
  name: 'MyDatePanel',
  props: {
    value: Object as PropType<Dayjs>,
    onSelect: Function as PropType<(value: Dayjs) => void>,
    onHover: Function as PropType<(value: Dayjs) => void>,
  },
  setup(props) {
    const startDate = dayjs().date(1).month(0)
    const innerValue = ref(props.value || startDate)

    watch(
      () => props.value,
      (value) => {
        if (value) {
          innerValue.value = value
        }
      },
    )

    const dateCount = computed(() => {
      const endDate = startDate.add(1, 'year').add(-1, 'day')
      return endDate.diff(startDate, 'day')
    })

    const sliderValue = computed(() => {
      const diff = innerValue.value.diff(startDate, 'day')
      return Math.min(Math.max(0, diff), dateCount.value)
    })

    const handleChange = (nextValue: number) => {
      const nextDate = startDate.add(nextValue, 'day')
      innerValue.value = nextDate
      props.onHover?.(nextDate)
    }

    const handleSelect = () => {
      props.onSelect?.(innerValue.value)
    }

    return () => {
      const Flex = resolveComponent('sue-flex') as any
      const Slider = resolveComponent('sue-slider') as any
      const Title = resolveComponent('sue-editable-text') as any
      const Button = resolveComponent('sue-button') as any

      return h(
        Flex,
        { vertical: true, gap: 'small', style: { padding: '16px' } },
        {
          default: () => [
            h(Title, { level: 4, style: { margin: 0 }, title: 'no, it\'s not' }, () => 'The BEST Picker Panel'),
            h(Slider, {
              min: 0,
              max: dateCount.value,
              value: sliderValue.value,
              onChange: handleChange,
              tooltip: {
                formatter: (nextValue?: number) =>
                  startDate.add(nextValue || 0, 'day').format('YYYY-MM-DD'),
              },
            }),
            h(Button, { type: 'primary', onClick: handleSelect }, () => 'That\'s It!'),
          ],
        },
      )
    }
  },
})

function handleChange(date: any, dateString: string | string[]) {
  console.log(date, dateString)
}
</script>

<template>
  <sue-space vertical>
    <sue-date-picker
      :show-now="false"
      :components="{ date: MyDatePanel }"
      @change="handleChange"
    />
  </sue-space>
</template>
```
### External use panel
Custom menu, external selection panel.
```vue
<script setup lang="ts">
import { ChevronDown } from '@lucide/vue'
import type { MenuItemType } from '@sue/design-web-vue'
import type { Dayjs } from 'dayjs'
import { ChevronDown } from '@sue/design-web-vue'
import dayjs from 'dayjs'
import { computed, h, ref, resolveComponent } from 'vue'

const dateDropdownOpen = ref(false)
const datePanelOpen = ref(false)
const dateValue = ref<Dayjs | null>(dayjs())

const rangeDropdownOpen = ref(false)
const rangePanelOpen = ref(false)
const rangeValue = ref<[Dayjs, Dayjs] | null>([dayjs(), dayjs().add(1, 'day')])

const DatePicker = resolveComponent('sue-date-picker') as any
const RangePicker = resolveComponent('sue-range-picker') as any

const dateMenuItems = computed<MenuItemType[]>(() => [
  {
    key: 'today',
    label: 'Today',
    onClick() {
      dateValue.value = dayjs()
      dateDropdownOpen.value = false
    },
  },
  {
    key: 'tomorrow',
    label: 'Tomorrow',
    onClick() {
      dateValue.value = dayjs().add(1, 'day')
      dateDropdownOpen.value = false
    },
  },
  {
    key: 'custom-date',
    label: h(
      'div',
      {
        style: { position: 'relative', overflow: 'hidden' },
        onClick: (event: MouseEvent) => {
          event.stopPropagation()
          datePanelOpen.value = true
        },
      },
      [
        h('div', 'Customize'),
        h(
          'div',
          {
            onClick: (event: MouseEvent) => {
              event.stopPropagation()
            },
          },
          [
            h(DatePicker, {
              open: datePanelOpen.value,
              styles: {
                root: {
                  pointerEvents: 'none',
                  opacity: 0,
                  position: 'absolute',
                  bottom: -12,
                  insetInlineStart: 0,
                },
              },
              onChange: (value: Dayjs | null) => {
                dateValue.value = value
                dateDropdownOpen.value = false
                datePanelOpen.value = false
              },
            }),
          ],
        ),
      ],
    ),
  },
])

const rangeMenuItems = computed<MenuItemType[]>(() => [
  {
    key: '7',
    label: '7 days',
    onClick() {
      rangeValue.value = [dayjs(), dayjs().add(7, 'day')]
      rangeDropdownOpen.value = false
    },
  },
  {
    key: '30',
    label: '30 days',
    onClick() {
      rangeValue.value = [dayjs(), dayjs().add(30, 'day')]
      rangeDropdownOpen.value = false
    },
  },
  {
    key: 'custom-date',
    label: h(
      'div',
      {
        style: { position: 'relative', overflow: 'hidden' },
        onClick: (event: MouseEvent) => {
          event.stopPropagation()
          rangePanelOpen.value = true
        },
      },
      [
        h('div', 'Customize'),
        h(
          'div',
          {
            onClick: (event: MouseEvent) => {
              event.stopPropagation()
            },
          },
          [
            h(RangePicker, {
              open: rangePanelOpen.value,
              styles: {
                root: {
                  pointerEvents: 'none',
                  opacity: 0,
                  position: 'absolute',
                  bottom: 0,
                  insetInlineStart: 0,
                },
              },
              onChange: (ranges: [Dayjs, Dayjs] | null) => {
                if (ranges?.[0] && ranges?.[1]) {
                  rangeValue.value = [ranges[0], ranges[1]]
                }
                else {
                  rangeValue.value = null
                }
                rangeDropdownOpen.value = false
                rangePanelOpen.value = false
              },
            }),
          ],
        ),
      ],
    ),
  },
])

const dateMenu = computed(() => ({ items: dateMenuItems.value }))
const rangeMenu = computed(() => ({ items: rangeMenuItems.value }))

function handleDateOpenChange(nextOpen: boolean) {
  dateDropdownOpen.value = nextOpen
  if (!nextOpen) {
    datePanelOpen.value = false
  }
}

function handleRangeOpenChange(nextOpen: boolean) {
  rangeDropdownOpen.value = nextOpen
  if (!nextOpen) {
    rangePanelOpen.value = false
  }
}
</script>

<template>
  <div style="display: flex; gap: 20%;">
    <div>
      <div style="margin-bottom: 12px;">
        DatePicker
      </div>
      <sue-dropdown
        arrow
        :open="dateDropdownOpen"
        :menu="dateMenu"
        :trigger="['click']"
        destroy-on-hidden
        @open-change="handleDateOpenChange"
      >
        <a @click.prevent>
          <sue-space>
            <span>{{ dateValue?.format('YYYY-MM-DD') }}</span>
            <ChevronDown  />
          </sue-space>
        </a>
      </sue-dropdown>
    </div>

    <div>
      <div style="margin-bottom: 12px;">
        RangePicker
      </div>
      <sue-dropdown
        arrow
        :open="rangeDropdownOpen"
        :menu="rangeMenu"
        :trigger="['click']"
        destroy-on-hidden
        @open-change="handleRangeOpenChange"
      >
        <a @click.prevent>
          <sue-space>
            <span>
              {{
                rangeValue
                  ? `${rangeValue[0].format('YYYY-MM-DD')} ~ ${rangeValue[1].format('YYYY-MM-DD')}`
                  : 'Select range'
              }}
            </span>
            <ChevronDown  />
          </sue-space>
        </a>
      </sue-dropdown>
    </div>
  </div>
</template>
```
### Buddhist Era
Use `locale` to support special calendar format.
```vue
<script setup lang="ts">
import en from '@sue/design-web-vue/date-picker/locale/en_US'
import enUS from '@sue/design-web-vue/locale/en_US'
import dayjs from 'dayjs'
import buddhistEra from 'dayjs/plugin/buddhistEra'
import { shallowRef } from 'vue'

dayjs.extend(buddhistEra)

const buddhistLocale: typeof en = {
  ...en,
  lang: {
    ...en.lang,
    fieldDateFormat: 'BBBB-MM-DD',
    fieldDateTimeFormat: 'BBBB-MM-DD HH:mm:ss',
    yearFormat: 'BBBB',
    cellYearFormat: 'BBBB',
  },
}

const globalBuddhistLocale: typeof enUS = {
  ...enUS,
  DatePicker: {
    ...enUS.DatePicker!,
    lang: buddhistLocale.lang,
  },
}

const defaultValue = dayjs('2024-01-01')
const localeDateValue = shallowRef(defaultValue)
const localeDateTimeValue = shallowRef(defaultValue)
const providerDateValue = shallowRef(defaultValue)
const providerDateTimeValue = shallowRef(defaultValue)

function handleChange(_: any, dateStr: string | string[]) {
  console.log('onChange:', dateStr)
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-editable-text :level="4" style="margin: 0;" title="no, it's not">
      By locale props
    </sue-editable-text>
    <sue-date-picker v-model:value="localeDateValue" :locale="buddhistLocale" @change="handleChange" />
    <sue-date-picker
      v-model:value="localeDateTimeValue"
      show-time
      :locale="buddhistLocale"
      @change="handleChange"
    />

    <sue-editable-text :level="4" style="margin: 0;">
      By ConfigProvider
    </sue-editable-text>
    <sue-config-provider :locale="globalBuddhistLocale">
      <sue-space vertical :size="12">
        <sue-date-picker v-model:value="providerDateValue" @change="handleChange" />
        <sue-date-picker v-model:value="providerDateTimeValue" show-time @change="handleChange" />
      </sue-space>
    </sue-config-provider>
  </sue-space>
</template>
```
### Status
Add status to DatePicker with `status`, which could be `error` or `warning`.
```vue
<template>
  <sue-space vertical style="width: 100%;">
    <sue-date-picker status="error" style="width: 100%;" />
    <sue-date-picker status="warning" style="width: 100%;" />
    <sue-range-picker status="error" style="width: 100%;" />
    <sue-range-picker status="warning" style="width: 100%;" />
  </sue-space>
</template>
```
### Variants
Variants of DatePicker, there are four variants: `outlined` `filled` `borderless` and `underlined`.
```vue
<template>
  <sue-flex vertical :gap="12">
    <sue-flex :gap="8">
      <sue-date-picker placeholder="Outlined" />
      <sue-range-picker :placeholder="['Outlined Start', 'Outlined End']" />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-date-picker placeholder="Filled" variant="filled" />
      <sue-range-picker :placeholder="['Filled Start', 'Filled End']" variant="filled" />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-date-picker placeholder="Borderless" variant="borderless" />
      <sue-range-picker :placeholder="['Borderless Start', 'Borderless End']" variant="borderless" />
    </sue-flex>
    <sue-flex :gap="8">
      <sue-date-picker placeholder="Underlined" variant="underlined" />
      <sue-range-picker :placeholder="['Underlined Start', 'Underlined End']" variant="underlined" />
    </sue-flex>
  </sue-flex>
</template>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of DatePicker by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import { theme } from '@sue/design-web-vue'

const { useToken } = theme
const { token } = useToken()

const customClasses = {
  root: 'custom-datepicker-root',
}

const stylesObject: DatePickerProps['styles'] = {
  input: { fontStyle: 'italic' },
  suffix: { opacity: 0.85 },
}

const stylesFn: DatePickerProps['styles'] = (info) => {
  if (info.props.size === 'large') {
    return {
      root: { borderColor: '#722ed1' },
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
    <sue-date-picker :classes="customClasses" :styles="stylesObject" placeholder="Object" />
    <sue-date-picker :classes="customClasses" :styles="stylesFn" placeholder="Function" size="large" />
  </sue-flex>
</template>

<style scoped>
.custom-datepicker-root {
  border: 1px solid v-bind('token.colorPrimary');
  width: 200px;
}
</style>
```
### Placement
You can manually specify the position of the popup via `placement`.
```vue
<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

type PlacementType = DatePickerProps['placement']

const placement = shallowRef<PlacementType>('topLeft')
</script>

<template>
  <sue-space vertical :size="12">
    <sue-radio-group v-model:value="placement">
      <sue-radio-button value="topLeft">
        topLeft
      </sue-radio-button>
      <sue-radio-button value="topRight">
        topRight
      </sue-radio-button>
      <sue-radio-button value="bottomLeft">
        bottomLeft
      </sue-radio-button>
      <sue-radio-button value="bottomRight">
        bottomRight
      </sue-radio-button>
    </sue-radio-group>
    <sue-date-picker :placement="placement" />
    <sue-range-picker :placement="placement" />
  </sue-space>
</template>
```
### Prefix and Suffix
Custom `prefix` and `suffixIcon`.
```vue
<script setup lang="ts">
import { Smile } from '@lucide/vue'
import type { Dayjs } from 'dayjs'
import { Smile } from '@sue/design-web-vue'
import { h } from 'vue'

const smileIcon = h(Smile)

function handleChange(date: Dayjs | (Dayjs | null)[] | null, dateString: string | string[] | null) {
  console.log(date, dateString)
}
</script>

<template>
  <sue-space vertical :size="12">
    <sue-date-picker :suffix-icon="smileIcon" @change="handleChange" />
    <sue-date-picker :suffix-icon="smileIcon" picker="month" @change="handleChange" />
    <sue-range-picker :suffix-icon="smileIcon" @change="handleChange" />
    <sue-date-picker :suffix-icon="smileIcon" picker="week" @change="handleChange" />
    <sue-date-picker suffix-icon="ab" @change="handleChange" />
    <sue-date-picker suffix-icon="ab" picker="month" @change="handleChange" />
    <sue-range-picker suffix-icon="ab" @change="handleChange" />
    <sue-date-picker suffix-icon="ab" picker="week" @change="handleChange" />
    <sue-date-picker :prefix="smileIcon" picker="week" @change="handleChange" />
    <sue-date-picker prefix="Event Period" picker="week" @change="handleChange" />
    <sue-range-picker :prefix="smileIcon" picker="week" @change="handleChange" />
    <sue-range-picker prefix="Event Period" picker="week" @change="handleChange" />
  </sue-space>
</template>
```

## API

Common props ref：[Common props](/docs/vue/common-props)

There are five kinds of picker:

- DatePicker
- DatePicker[picker="month"]
- DatePicker[picker="week"]
- DatePicker[picker="year"]
- DatePicker[picker="quarter"] (Added in 4.1.0)
- RangePicker

### Localization

The default locale is en-US, if you need to use other languages, recommend to use internationalized components provided by us at the entrance. Look at: [ConfigProvider](/components/config-provider/).

If there are special needs (only modifying single component language), Please use the property: locale. Example: [default].

```vue
<script setup lang="ts">
import zhCN from '@sue/design-web-vue/locale/zh_CN'
import dayjs from 'dayjs'

import 'dayjs/locale/zh-cn'

dayjs.locale('zh-cn')
</script>

<template>
  <sue-config-provider :locale="zhCN">
    <sue-date-picker :default-value="dayjs('2015-01-01', 'YYYY-MM-DD')" />
  </sue-config-provider>
</template>
```

### Common API

The following APIs are shared by DatePicker, RangePicker.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowClear | Customize clear button | boolean \| \{ clearIcon?: VueNode \} | true | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| cellRender | Custom rendering function for picker cells | (current: dayjs, info: { originNode: VueNode, today: DateType, range?: 'start' \| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \| 'minute' \| 'second' \| 'meridiem' }) => VueNode | - | - |
| components | Custom panels | Record<Panel \| 'input', Component> | - | - |
| defaultOpen | Initial open state of picker | boolean | - | - |
| disabled | Determine whether the DatePicker is disabled | boolean | false | - |
| disabledDate | Specify the date that cannot be selected | (currentDate: dayjs, info: { from?: dayjs, type: Picker }) => boolean | - | - |
| format | To set the date format, support multi-format matching when it is an array, display the first one shall prevail. refer to [dayjs#format](https://day.js.org/docs/en/display/format). for example: [Custom Format](#date-picker-demo-format) | [formatType](#formattype) | [@rc-component/picker] | - |
| valueFormat | Set the binding value format. After setting, `value`, `defaultValue`, and `v-model:value` can use formatted strings, and `change` returns strings in the same format. Demo: [Value Format](#date-picker-demo-value-format) | string | - | - |
| order | Auto order date when multiple or range selection | boolean | true | - |
| preserveInvalidOnBlur | Not clean input on blur even when the typing is invalidate | boolean | false | - |
| getPopupContainer | To set the container of the floating layer, while the default is to create a `div` element in `body` | function(trigger) | - | - |
| inputReadOnly | Set the `readonly` attribute of the input tag (avoids virtual keyboard on touch devices) | boolean | false | - |
| locale | Localization configuration | object | [default] | - |
| minDate | The minimum date, which also limits the range of panel switching | dayjs | - | - |
| maxDate | The maximum date, which also limits the range of panel switching | dayjs | - | - |
| mode | The picker panel mode（ [Cannot select year or month anymore?](/docs/vue/faq#when-set-mode-to-datepickerrangepicker-cannot-select-year-or-month-anymore) ) | `time` \| `date` \| `month` \| `year` \| `decade` | - | - |
| needConfirm | Need click confirm button to trigger value change. Default `false` when `multiple` | boolean | - | - |
| nextIcon | The custom next icon | VueNode | - | - |
| open | The open state of picker | boolean | - | - |
| panelRender | Customize panel render | (panelNode) => VueNode | - | - |
| picker | Set picker type | `date` \| `week` \| `month` \| `quarter` \| `year` | `date` | - |
| placeholder | The placeholder of date input | string \| [string, string] | - | - |
| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | - |
| ~~popupStyle~~ | To customize the style of the popup calendar, use `styles.popup.root` instead | CSSProperties | {} | - |
| prefix | The custom prefix | VueNode | - | - |
| presets | The preset ranges for quick selection, Since `5.8.0`, preset value supports callback function. | { label: VueNode, value: Dayjs \| ( => Dayjs) }[] | - | - |
| prevIcon | The custom prev icon | VueNode | - | - |
| previewValue | When the user selects the date hover option, the value of the input field undergoes a temporary change | false \| hover | hover | - |
| size | To determine the size of the input box, the height of `large` and `small`, are 40px and 24px respectively, while medium size is 32px | `large` \| `medium` \| `small` | - | - |
| status | Set validation status | 'error' \| 'warning' | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| suffixIcon | The custom suffix icon | VueNode | - | - |
| superNextIcon | The custom super next icon | VueNode | - | - |
| superPrevIcon | The custom super prev icon | VueNode | - | - |
| variant | Variants of picker | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |

### Common Methods

| Name | Description | Version |
| --- | --- | --- |
| blur | Remove focus | - |
| focus | Get focus | - |

### DatePicker

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| defaultPickerValue | Default panel date, will be reset when panel open | [dayjs](https://day.js.org/) | - | - |
| defaultValue | To set default date, if start time or end time is null or undefined, the date range will be an open interval | [dayjs](https://day.js.org/) | - | - |
| disabledTime | To specify the time that cannot be selected | function(date) | - | - |
| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM-DD` | - |
| multiple | Enable multiple selection. Not support `showTime` | boolean | false | - |
| pickerValue | Panel date. Used for controlled switching of panel date. Work with `onPanelChange` | [dayjs](https://day.js.org/) | - | - |
| renderExtraFooter | Render extra footer in panel | (mode) => VueNode | - | - |
| showNow | Show the fast access of current datetime | boolean | - | - |
| showTime | To provide an additional time selection | object \| boolean | [TimePicker Options](/components/time-picker/#api) | - |
| ~~showTime.defaultValue~~ | Use `showTime.defaultOpenValue` instead | [dayjs](https://day.js.org/) | dayjs | - |
| showTime.defaultOpenValue | To set default time of selected date, [demo](#date-picker-demo-disabled-date) | [dayjs](https://day.js.org/) | dayjs | - |
| showWeek | Show week info when in DatePicker | boolean | false | - |
| value | To set date, support `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=year]

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| defaultValue | To set default date | [dayjs](https://day.js.org/) | - | - |
| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY` | - |
| multiple | Enable multiple selection | boolean | false | - |
| renderExtraFooter | Render extra footer in panel |  => VueNode | - | - |
| value | To set date, support `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=quarter]

Added in `4.1.0`.

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| defaultValue | To set default date | [dayjs](https://day.js.org/) | - | - |
| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-\QQ` | - |
| multiple | Enable multiple selection | boolean | false | - |
| renderExtraFooter | Render extra footer in panel |  => VueNode | - | - |
| value | To set date, support `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=month]

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| defaultValue | To set default date | [dayjs](https://day.js.org/) | - | - |
| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM` | - |
| multiple | Enable multiple selection | boolean | false | - |
| renderExtraFooter | Render extra footer in panel |  => VueNode | - | - |
| value | To set date, support `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=week]

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| defaultValue | To set default date | [dayjs](https://day.js.org/) | - | - |
| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-wo` | - |
| multiple | Enable multiple selection | boolean | false | - |
| renderExtraFooter | Render extra footer in panel | (mode) => VueNode | - | - |
| value | To set date, support `v-model:value` | [dayjs](https://day.js.org/) | - | - |
| showWeek | Show week info when in DatePicker | boolean | true | - |

### RangePicker

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| allowEmpty | Allow start or end input leave empty | [boolean, boolean] | [false, false] | - |
| cellRender | Custom rendering function for picker cells | (current: dayjs, info: { originNode: VueNode, today: DateType, range?: 'start' \| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \| 'minute' \| 'second' \| 'meridiem' }) => VueNode | - | - |
| defaultPickerValue | Default panel date, will be reset when panel open | [dayjs](https://day.js.org/)[] | - | - |
| defaultValue | To set default date | [dayjs](https://day.js.org/)[] | - | - |
| disabled | If disable start or end | [boolean, boolean] | - | - |
| disabledTime | To specify the time that cannot be selected |`function(date: dayjs, partial: start \| end, info: { from?: dayjs })`| - | - |
| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM-DD HH:mm:ss` | - |
| id | Config input ids | `{ start?: string, end?: string }` | - | - |
| pickerValue | Panel date. Used for controlled switching of panel date. Work with `onPanelChange` | [dayjs](https://day.js.org/)[] | - | - |
| presets | The preset ranges for quick selection, Since `5.8.0`, preset value supports callback function. | { label: VueNode, value: (Dayjs \| ( => Dayjs))[] }[] | - | - |
| renderExtraFooter | Render extra footer in panel |  => VueNode | - | - |
| separator | Set separator between inputs | VueNode | `<ArrowRight />` | - |
| showTime | To provide an additional time selection | object \| boolean | [TimePicker Options](/components/time-picker/#api) | - |
| ~~showTime.defaultValue~~ | Use `showTime.defaultOpenValue` instead | [dayjs](https://day.js.org/)[] | [dayjs, dayjs] | - |
| showTime.defaultOpenValue | To set default time of selected date, [demo](#date-picker-demo-disabled-date) | [dayjs](https://day.js.org/)[] | [dayjs, dayjs] | - |
| value | To set date, support `v-model:value` | [dayjs](https://day.js.org/)[] | - | - |

#### formatType

```typescript
import type { Dayjs } from 'dayjs'

type Generic = string
type GenericFn = (value: Dayjs) => string

export type FormatType
  = | Generic
    | GenericFn
    | Array<Generic | GenericFn>
    | {
      format: string
      type?: 'mask'
    }
```

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback function, can be executed when the selected time is changing | (date: Dayjs \| Dayjs[] \| null, dateString: string \| string[] \| null) => void | - |
| update:value | - | (date: Dayjs \| Dayjs[] \| null) => void | - |
| calendarChange | Callback function, can be executed when the start time or the end time of the range is changing. `info` argument is added in 4.4.0 | (dates: [Dayjs, Dayjs], dateStrings: [string, string], info: { range: 'start' \| 'end' }) => void | - |
| panelChange | Callback when picker panel mode is changed | (value: Dayjs, mode: PickerMode) => void | - |
| openChange | Callback function, can be executed whether the popup calendar is popped up or closed | (open: boolean) => void | - |
| ok | Callback when click ok button |  => void | - |
| select | - | (date: Dayjs) => void | - |
| focus | Trigger when get focus | (event: FocusEvent, info: { range: 'start' \| 'end' }) => void | - |
| blur | Trigger when lose focus | (event: FocusEvent, info: { range: 'start' \| 'end' }) => void | - |
| keydown | - | (event: KeyboardEvent, preventDefault: VoidFunction) => void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| suffixIcon | The custom suffix icon |  => any | - |
| renderExtraFooter | Render extra footer in panel | (mode: PickerMode) => any | - |
| panelRender | Customize panel render | (originPanel: VueNode) => any | - |
| inputRender | - | (props: Record<string, any>) => any | - |
| cellRender | Custom rendering function for picker cells | (ctx: { current: AnyObject, info: any }) => any | - |

## Semantic DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="DatePicker"></ComponentTokenTable>

## FAQ

### When set mode to DatePicker/RangePicker, cannot select year or month anymore? {#faq-mode-cannot-select}

Please refer [FAQ](/docs/vue/faq#when-set-mode-to-datepickerrangepicker-cannot-select-year-or-month-anymore)

### Why does the date picker switch to the date panel after selecting the year instead of the month panel? {#faq-year-to-date-panel}

After selecting the year, the system directly switches to the date panel instead of month panel. This design is intended to reduce the user's operational burden by allowing them to complete the year modification with just one click, without having to enter the month selection interface again. At the same time, it also avoids additional cognitive burden of remembering the month.

### How to use DatePicker with customize date library like dayjs? {#faq-custom-date-library}

Please refer [Use custom date library](/docs/vue/use-custom-date-library#datepicker)

### Why config dayjs.locale globally not work? {#faq-locale-not-work}

DatePicker default set `locale` as `en` in v4. You can config DatePicker `locale` prop or [ConfigProvider `locale`](/components/config-provider) prop instead.

#### Date-related components locale is not working?

See FAQ [Date-related-components-locale-is-not-working?](/docs/vue/faq#date-related-components-locale-is-not-working)

### How to modify start day of week? {#faq-week-start-day}

Please use correct [language](/docs/vue/i18n) ([#5605]), or update dayjs `locale` config:

- Example: <https://codesandbox.io/s/dayjs-day-of-week-x9tuj2?file=/demo.tsx>

```js
import dayjs from 'dayjs'

import updateLocale from 'dayjs/plugin/updateLocale'

import 'dayjs/locale/zh-cn'

dayjs.extend(updateLocale)
dayjs.updateLocale('zh-cn', {
  weekStart: 0,
})
```

### Why origin panel don't switch when using `panelRender`? {#faq-panel-render-switch}

When you change the layout of nodes by `panelRender`, React will unmount and re-mount it which reset the component state. You should keep the layout stable. Please ref [#27263] for more info.

### How to understand disabled time and date? {#faq-disabled-date-time}

Please refer to the blog ['Why is it so hard to disable the date?'](/docs/blog/picker), to learn how to use it.
