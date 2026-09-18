# DatePicker

## 何时使用 {#when-to-use}

当用户需要输入一个日期，可以点击标准输入框，弹出日期面板进行选择。

## 示例 {#examples}

### 基本
最简单的用法，在浮层中可以选择或者输入日期。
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
### 范围选择器
通过设置 `picker` 属性，指定范围选择器类型。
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
### 多选
多选，不支持 `showTime` 以及 `picker="time"`。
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
### 选择确认
DatePicker 默认会根据 `picker` 的交互行为，自动选择是否需要确认按钮。你也可以通过 `needConfirm` 属性来手动设置是否需要确认按钮。当有 `needConfirm` 时，用户始终需要点击确认按钮才能完成选择。反之，则会在选择或者失去焦点时提交。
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
### 切换不同的选择器
提供选择器，自由切换不同类型的日期选择器，常用于日期筛选场合。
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
### 日期格式
使用 `format` 属性，可以自定义日期显示格式。当 `format` 为数组时，选择器输入框可以输入数组中任意一个有效格式。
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
### 值格式化
通过 `valueFormat` 指定日期值的格式。设置后，`v-model:value` 可以直接使用字符串值。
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
### 日期时间选择
增加选择时间功能，当 `showTime` 为一个对象时，其属性会传递给内建的 `TimePicker`。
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
### 格式对齐
输入格式对齐，通过键盘左右切换焦点。失去焦点时会尝试对齐到最后合法的日期。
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
### 日期限定范围
通过 `minDate` 和 `maxDate` 限定日期范围。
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
### 禁用
选择框的不可用状态。你也可以通过数组单独禁用 RangePicker 的其中一项。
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
### 不可选择日期和时间
可用 `disabledDate` 和 `disabledTime` 分别禁止选择部分日期和时间，其中 `disabledTime` 需要和 `showTime` 一起使用。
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
### 允许留空
在范围选择时，可以允许留空。这对于需要保留“至今”日期项颇为有用。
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
### 选择不超过一定的范围
使用 `disabledDate` 的 `info.from` 来限制动态的日期区间选择。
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
### 预设范围
可以预设常用的日期范围以提高用户体验。自 `5.8.0` 开始，preset value 支持回调函数返回值方式。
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
### 额外的页脚
在浮层中加入额外的页脚，以满足某些定制信息的需求。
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
### 三种大小
三种大小的输入框，若不设置，则为 `middle`。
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
### 定制单元格
使用 `cellRender` 插槽可以自定义单元格的内容和样式。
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
### 定制面板
通过 `components` 替换对应面板。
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
### 外部使用面板
自定义菜单，外置选择面板。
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
### 佛历格式
通过 `locale` 配置支持特殊的年历格式。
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
### 自定义状态
使用 `status` 为 DatePicker 添加状态，可选 `error` 或者 `warning`。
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
### 形态变体
DatePicker 形态变体，可选 `outlined` `filled` `borderless` `underlined` 四种形态。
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
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 DatePicker 的[语义化结构](#semantic-dom)样式。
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
### 弹出位置
可以通过 `placement` 手动指定弹出的位置。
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
### 前后缀
自定义前缀 `prefix` 和后缀图标 `suffixIcon`。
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

通用属性参考：[通用属性](/docs/vue/common-props)

日期类组件包括以下五种形式。

- DatePicker
- DatePicker[picker="month"]
- DatePicker[picker="week"]
- DatePicker[picker="year"]
- DatePicker[picker="quarter"] (4.1.0 新增)
- RangePicker

### 国际化配置 {#localization}

默认配置为 en-US，如果你需要设置其他语言，推荐在入口处使用我们提供的国际化组件，详见：[ConfigProvider](/components/config-provider/)。

如有特殊需求（仅修改单一组件的语言），请使用 locale 参数，参考：[默认配置]。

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

### 共同的 API {#common-api}

以下 API 为 DatePicker、RangePicker 共享的 API。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowClear | 自定义清除按钮 | boolean \| \{ clearIcon?: VueNode \} | true | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), string> | - | - |
| cellRender | 自定义单元格的内容 | (current: dayjs, info: { originNode: VueNode, today: DateType, range?: 'start' \| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \| 'minute' \| 'second' \| 'meridiem' }) => VueNode | - | - |
| components | 自定义面板 | Record<Panel \| 'input', Component> | - | - |
| defaultOpen | 是否默认展开控制弹层 | boolean | - | - |
| disabled | 禁用 | boolean | false | - |
| disabledDate | 不可选择的日期 | (currentDate: dayjs, info: { from?: dayjs, type: Picker }) => boolean | - | - |
| format | 设置日期格式，为数组时支持多格式匹配，展示以第一个为准。配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。示例：[自定义格式](#date-picker-demo-format) | [formatType](#formattype) | [@rc-component/picker] | - |
| valueFormat | 设置绑定值的格式。设置后 `value`、`defaultValue`、`v-model:value` 可使用格式化字符串，`change` 返回同格式字符串。示例：[值格式化](#date-picker-demo-value-format) | string | - | - |
| order | 多选、范围时是否自动排序 | boolean | true | - |
| preserveInvalidOnBlur | 失去焦点是否要清空输入框内无效内容 | boolean | false | - |
| getPopupContainer | 定义浮层的容器，默认为 body 上新建 div | function(trigger) | - | - |
| inputReadOnly | 设置输入框为只读（避免在移动设备上打开虚拟键盘） | boolean | false | - |
| locale | 国际化配置 | object | [默认配置] | - |
| minDate | 最小日期，同样会限制面板的切换范围 | dayjs | - | - |
| maxDate | 最大日期，同样会限制面板的切换范围 | dayjs | - | - |
| mode | 日期面板的状态（[设置后无法选择年份/月份？](/docs/vue/faq#when-set-mode-to-datepickerrangepicker-cannot-select-year-or-month-anymore)） | `time` \| `date` \| `month` \| `year` \| `decade` | - | - |
| needConfirm | 是否需要确认按钮，为 `false` 时失去焦点即代表选择。当设置 `multiple` 时默认为 `false` | boolean | - | - |
| nextIcon | 自定义下一个图标 | VueNode | - | - |
| open | 控制弹层是否展开 | boolean | - | - |
| panelRender | 自定义渲染面板 | (panelNode) => VueNode | - | - |
| picker | 设置选择器类型 | `date` \| `week` \| `month` \| `quarter` \| `year` | `date` | - |
| placeholder | 输入框提示文字 | string \| [string, string] | - | - |
| placement | 选择框弹出的位置 | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | - |
| ~~popupStyle~~ | 额外的弹出日历样式，使用 `styles.popup.root` 替代 | CSSProperties | {} | - |
| prefix | 自定义前缀 | VueNode | - | - |
| presets | 预设时间范围快捷选择, 自 `5.8.0` 起 value 支持函数返回值 | { label: VueNode, value: Dayjs \| ( => Dayjs) }[] | - | - |
| prevIcon | 自定义上一个图标 | VueNode | - | - |
| previewValue | 当用户选择日期悬停选项时，输入字段的值会发生临时更改 | false \| hover | hover | - |
| size | 输入框大小，`large` 高度为 40px，`small` 为 24px，medium 为 32px | `large` \| `medium` \| `small` | - | - |
| status | 设置校验状态 | 'error' \| 'warning' | - | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: { props })=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - | - |
| suffixIcon | 自定义的选择框后缀图标 | VueNode | - | - |
| superNextIcon | 自定义 `>>` 切换图标 | VueNode | - | - |
| superPrevIcon | 自定义 `<<` 切换图标 | VueNode | - | - |
| variant | 形态变体 | `outlined` \| `borderless` \| `filled` \| `underlined` | `outlined` | - |

### 共同的方法 {#common-methods}

| 名称 | 描述 | 版本 |
| --- | --- | --- |
| blur | 移除焦点 | - |
| focus | 获取焦点 | - |

### DatePicker

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| defaultPickerValue | 默认面板日期，每次面板打开时会被重置到该日期 | [dayjs](https://day.js.org/) | - | - |
| defaultValue | 默认日期，如果开始时间或结束时间为 `null` 或者 `undefined`，日期范围将是一个开区间 | [dayjs](https://day.js.org/) | - | - |
| disabledTime | 不可选择的时间 | function(date) | - | - |
| format | 展示的日期格式，配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。 | [formatType](#formattype) | `YYYY-MM-DD` | - |
| multiple | 是否为多选，不支持 `showTime` | boolean | false | - |
| pickerValue | 面板日期，可以用于受控切换面板所在日期。配合 `onPanelChange` 使用。 | [dayjs](https://day.js.org/) | - | - |
| renderExtraFooter | 在面板中添加额外的页脚 | (mode) => VueNode | - | - |
| showNow | 显示当前日期时间的快捷选择 | boolean | - | - |
| showTime | 增加时间选择功能 | Object \| boolean | [TimePicker Options](/components/time-picker-cn#api) | - |
| ~~showTime.defaultValue~~ | 请使用 `showTime.defaultOpenValue` | [dayjs](https://day.js.org/) | dayjs | - |
| showTime.defaultOpenValue | 设置用户选择日期时默认的时分秒，[例子](#date-picker-demo-disabled-date) | [dayjs](https://day.js.org/) | dayjs | - |
| showWeek | DatePicker 下展示当前周 | boolean | false | - |
| value | 日期，支持 `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=year] {#date-picker-picker-year}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| defaultValue | 默认日期 | [dayjs](https://day.js.org/) | - | - |
| format | 展示的日期格式，配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。 | [formatType](#formattype) | `YYYY` | - |
| multiple | 是否为多选 | boolean | false | - |
| renderExtraFooter | 在面板中添加额外的页脚 |  => VueNode | - | - |
| value | 日期，支持 `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=quarter] {#date-picker-picker-quarter}

`4.1.0` 新增。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| defaultValue | 默认日期 | [dayjs](https://day.js.org/) | - | - |
| format | 展示的日期格式，配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。 | [formatType](#formattype) | `YYYY-\QQ` | - |
| multiple | 是否为多选 | boolean | false | - |
| renderExtraFooter | 在面板中添加额外的页脚 |  => VueNode | - | - |
| value | 日期，支持 `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=month] {#date-picker-picker-month}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| defaultValue | 默认日期 | [dayjs](https://day.js.org/) | - | - |
| format | 展示的日期格式，配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。 | [formatType](#formattype) | `YYYY-MM` | - |
| multiple | 是否为多选 | boolean | false | - |
| renderExtraFooter | 在面板中添加额外的页脚 |  => VueNode | - | - |
| value | 日期，支持 `v-model:value` | [dayjs](https://day.js.org/) | - | - |

### DatePicker[picker=week] {#date-picker-picker-week}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| defaultValue | 默认日期 | [dayjs](https://day.js.org/) | - | - |
| format | 展示的日期格式，配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。 | [formatType](#formattype) | `YYYY-wo` | - |
| multiple | 是否为多选 | boolean | false | - |
| renderExtraFooter | 在面板中添加额外的页脚 | (mode) => VueNode | - | - |
| value | 日期，支持 `v-model:value` | [dayjs](https://day.js.org/) | - | - |
| showWeek | DatePicker 下展示当前周 | boolean | true | - |

### RangePicker

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| allowEmpty | 允许起始项部分为空 | [boolean, boolean] | [false, false] | - |
| cellRender | 自定义单元格的内容 | (current: dayjs, info: { originNode: VueNode, today: DateType, range?: 'start' \| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \| 'minute' \| 'second' \| 'meridiem' }) => VueNode | - | - |
| defaultPickerValue | 默认面板日期，每次面板打开时会被重置到该日期 | [dayjs](https://day.js.org/)[] | - | - |
| defaultValue | 默认日期 | [dayjs](https://day.js.org/)[] | - | - |
| disabled | 禁用起始项 | [boolean, boolean] | - | - |
| disabledTime | 不可选择的时间 | `function(date: dayjs, partial: start \| end, info: { from?: dayjs })` | - | - |
| format | 展示的日期格式，配置参考 [dayjs#format](https://day.js.org/docs/zh-CN/display/format#%E6%94%AF%E6%8C%81%E7%9A%84%E6%A0%BC%E5%BC%8F%E5%8C%96%E5%8D%A0%E4%BD%8D%E7%AC%A6%E5%88%97%E8%A1%A8)。 | [formatType](#formattype) | `YYYY-MM-DD HH:mm:ss` | - |
| id | 设置输入框 `id` 属性。 | `{ start?: string, end?: string }` | - | - |
| pickerValue | 面板日期，可以用于受控切换面板所在日期。配合 `onPanelChange` 使用。 | [dayjs](https://day.js.org/)[] | - | - |
| presets | 预设时间范围快捷选择，自 `5.8.0` 起 value 支持函数返回值 | { label: VueNode, value: (Dayjs \| ( => Dayjs))[] }[] | - | - |
| renderExtraFooter | 在面板中添加额外的页脚 |  => VueNode | - | - |
| separator | 设置分隔符 | VueNode | `<ArrowRight />` | - |
| showTime | 增加时间选择功能 | Object\|boolean | [TimePicker Options](/components/time-picker-cn#api) | - |
| ~~showTime.defaultValue~~ | 请使用 `showTime.defaultOpenValue` | [dayjs](https://day.js.org/)[] | [dayjs, dayjs] | - |
| showTime.defaultOpenValue | 设置用户选择日期时默认的时分秒，[例子](#date-picker-demo-disabled-date) | [dayjs](https://day.js.org/)[] | [dayjs, dayjs] | - |
| value | 日期，支持 `v-model:value` | [dayjs](https://day.js.org/)[] | - | - |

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

### 事件 {#events}

| 事件 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| change | 时间发生变化的回调 | (date: Dayjs \| Dayjs[] \| null, dateString: string \| string[] \| null) => void | - |
| update:value | - | (date: Dayjs \| Dayjs[] \| null) => void | - |
| calendarChange | 待选日期发生变化的回调。`info` 参数自 4.4.0 添加 | (dates: [Dayjs, Dayjs], dateStrings: [string, string], info: { range: 'start' \| 'end' }) => void | - |
| panelChange | 日历面板切换的回调 | (value: Dayjs, mode: PickerMode) => void | - |
| openChange | 弹出日历和关闭日历的回调 | (open: boolean) => void | - |
| ok | 点击确定按钮的回调 |  => void | - |
| select | - | (date: Dayjs) => void | - |
| focus | 聚焦时回调 | (event: FocusEvent, info: { range: 'start' \| 'end' }) => void | - |
| blur | 失焦时回调 | (event: FocusEvent, info: { range: 'start' \| 'end' }) => void | - |
| keydown | - | (event: KeyboardEvent, preventDefault: VoidFunction) => void | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| suffixIcon | 自定义的选择框后缀图标 |  => any | - |
| renderExtraFooter | 在面板中添加额外的页脚 | (mode: PickerMode) => any | - |
| panelRender | 自定义渲染面板 | (originPanel: VueNode) => any | - |
| inputRender | - | (props: Record<string, any>) => any | - |
| cellRender | 自定义单元格的内容 | (ctx: { current: AnyObject, info: any }) => any | - |

## Semantic DOM

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="DatePicker"></ComponentTokenTable>

## FAQ

### 当我指定了 DatePicker/RangePicker 的 `mode` 属性后点击后无法选择年份月份？ {#faq-mode-cannot-select}

请参考 [FAQ](/docs/vue/faq#when-set-mode-to-datepickerrangepicker-cannot-select-year-or-month-anymore)

### 为什么选完年之后会直接切回日期面板而不是月面板？ {#faq-year-to-date-panel}

选完年之后会直接切回日期面板而不是月面板，这是为了减少用户操作步骤。在绝大多数场景下，用户修改年份的同时，很可能不会修改月份，所以在选完年之后，直接切回日期面板更符合用户需求。

### 如何在 DatePicker 中使用自定义日期库（如 dayjs）? {#faq-custom-date-library}

请参考 [Use custom date library](/docs/vue/use-custom-date-library#datepicker)

### 为什么全局设置了 dayjs.locale 但 DatePicker 语言没变化？ {#faq-locale-not-work}

DatePicker 在 v4 默认将 `locale` 设置为 `en`，你可以通过 DatePicker 的 `locale` 属性或 [ConfigProvider `locale`](/components/config-provider) 属性来指定语言。

#### 日期相关的组件语言为什么不生效？

请查看 FAQ [Date-related-components-locale-is-not-working?](/docs/vue/faq#date-related-components-locale-is-not-working)

### 如何修改周的起始日？ {#faq-week-start-day}

请使用正确的 [language](/docs/vue/i18n) ([#5605])，或更新 dayjs `locale` 配置：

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

### 使用 `panelRender` 时为什么面板不会切换？ {#faq-panel-render-switch}

当你通过 `panelRender` 改变节点 layout 的时候，原本 Panel 会被 React 卸载然后重新挂载，造成内部状态被重置。这就导致 Panel 的切换失效。你需要保持节点结构稳定。详见 [#27263]。

### 如何理解日期时间的禁用？ {#faq-disabled-date-time}

请参考博客 [《为什么禁用日期这么难》](/docs/blog/picker) 了解使用方式。
