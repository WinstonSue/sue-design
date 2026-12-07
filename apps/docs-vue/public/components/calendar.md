# Calendar

## When To Use {#when-to-use}

When data is in the form of dates, such as schedules, timetables, prices calendar, lunar calendar. This component also supports Year/Month switch.

## Examples {#examples}

### Basic
A basic calendar component with Year/Month switch.
```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const value = shallowRef()
</script>

<template>
  <sue-calendar v-model:value="value" />
</template>
```
### Notice Calendar
This component can be rendered by using `cellRender` with the data you need.
```vue
<script setup lang="ts">
import type { BadgeProps } from '@w-sue/design-web-vue'

function getListData(value: any) {
  let listData: { type: string, content: string }[] = [] // Specify the type of listData
  switch (value.date()) {
    case 8:
      listData = [
        { type: 'warning', content: 'This is warning event.' },
        { type: 'success', content: 'This is usual event.' },
      ]
      break
    case 10:
      listData = [
        { type: 'warning', content: 'This is warning event.' },
        { type: 'success', content: 'This is usual event.' },
        { type: 'error', content: 'This is error event.' },
      ]
      break
    case 15:
      listData = [
        { type: 'warning', content: 'This is warning event' },
        { type: 'success', content: 'This is very long usual event......' },
        { type: 'error', content: 'This is error event 1.' },
        { type: 'error', content: 'This is error event 2.' },
        { type: 'error', content: 'This is error event 3.' },
        { type: 'error', content: 'This is error event 4.' },
      ]
      break
    default:
  }
  return listData || []
}

function getMonthData(value: any) {
  if (value.month() === 8) {
    return 1394
  }
}
</script>

<template>
  <sue-calendar>
    <template #cellRender="{ date, info }">
      <template v-if="info.type === 'date'">
        <ul class="events">
          <li v-for="item in getListData(date)" :key="item.content">
            <sue-badge :status="item.type as BadgeProps['status']" :text="item.content" />
          </li>
        </ul>
      </template>
      <template v-else-if="info.type === 'month'">
        <div v-if="getMonthData(date)" class="notes-month">
          <section>{{ getMonthData(date) }}</section>
          <span>Backlog number</span>
        </div>
      </template>
    </template>
  </sue-calendar>
</template>

<style scoped>
.events {
  margin: 0;
  padding: 0;
  list-style: none;
}

.events .sue-badge-status {
  width: 100%;
  overflow: hidden;
  font-size: 12px;
  white-space: nowrap;
  text-overflow: ellipsis;
}

.notes-month {
  font-size: 28px;
  text-align: center;
}

.notes-month section {
  font-size: 28px;
}
</style>
```
### Card
Nested inside a container element for rendering in limited space.
```vue
<script setup lang="ts">
import type { CalendarProps } from '@w-sue/design-web-vue'
import type { Dayjs } from 'dayjs'
import { theme } from '@w-sue/design-web-vue'

const { token } = theme.useToken()

function onPanelChange(value: Dayjs, mode: CalendarProps<Dayjs>['mode']) {
  console.log(value.format('YYYY-MM-DD'), mode)
}
</script>

<template>
  <div class="wrapStyle">
    <sue-calendar :fullscreen="false" @panel-change="onPanelChange" />
  </div>
</template>

<style scoped>
.wrapStyle {
  width: 300px;
  border: 1px solid v-bind('token.colorBorder');
  border-radius: 8px;
}
</style>
```
### Selectable Calendar
A basic calendar component with Year/Month switch.
```vue
<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { ref } from 'vue'

const date = ref(dayjs('2017-01-25T00:00:00Z'))
const selectedValue = ref(dayjs('2017-01-25T00:00:00Z'))
function onSelect(value: Dayjs) {
  selectedValue.value = value
}
</script>

<template>
  <sue-alert :title="`You selected date: ${selectedValue?.format('YYYY-MM-DD')}`" />
  <sue-calendar
    v-model:value="date"
    @select="onSelect"
  />
</template>
```
### Lunar Calendar
Display lunar calendar, solar terms and other information.
```vue
<script setup lang="ts">
import type { CalendarProps } from '@w-sue/design-web-vue'
import type { Dayjs } from 'dayjs'
import { theme } from '@w-sue/design-web-vue'
import dayjs from 'dayjs'
import { HolidayUtil, Lunar } from 'lunar-typescript'
import { ref } from 'vue'

const { token } = theme.useToken()
const selectDate = ref<Dayjs>(dayjs())
const panelDate = ref<Dayjs>(dayjs())
function getYearLabel(year: number) {
  const d = Lunar.fromDate(new Date(year + 1, 0))
  return `${d.getYearInChinese()}年（${d.getYearInGanZhi()}${d.getYearShengXiao()}年）`
}

function getMonthLabel(month: number, value: Dayjs) {
  const d = Lunar.fromDate(new Date(value.year(), month))
  const lunar = d.getMonthInChinese()
  return `${month + 1}月（${lunar}月）`
}

function getCellDate(date) {
  const d = Lunar.fromDate(date.toDate())
  const lunar = d.getDayInChinese()
  const solarTerm = d.getJieQi()
  const isWeekend = date.day() === 6 || date.day() === 0
  const h = HolidayUtil.getHoliday(date.get('year'), date.get('month') + 1, date.get('date'))
  const displayHoliday = h?.getTarget() === h?.getDay() ? h?.getName() : undefined
  return { lunar, solarTerm, displayHoliday, isWeekend }
}

function getCellMonth(date) {
  const d2 = Lunar.fromDate(new Date(date.get('year'), date.get('month')))
  const month = d2.getMonthInChinese()
  return month
}

function getMonthOptions(value) {
  const start = 0
  const end = 12
  const monthOptions = []

  let current = value.clone()
  const localeData = value.localeData()
  const months = []
  for (let i = 0; i < 12; i++) {
    current = current.month(i)
    months.push(localeData.monthsShort(current))
  }

  for (let i = start; i < end; i++) {
    monthOptions.push({
      label: getMonthLabel(i, value),
      value: i,
    })
  }
  return monthOptions
}

function getOptions(value) {
  const year = value.year()
  const options = []
  for (let i = year - 10; i < year + 10; i += 1) {
    options.push({
      label: getYearLabel(i),
      value: i,
    })
  }
  return options
}

function onPanelChange(value: Dayjs, mode: CalendarProps<Dayjs>['mode']) {
  console.log(value.format('YYYY-MM-DD'), mode)
  panelDate.value = value
}

function onHeaderChange(value: Dayjs, onChange: (value: Dayjs) => void) {
  panelDate.value = value
  onChange(value)
}

function onSelect(value, selectInfo) {
  if (selectInfo.source === 'date') {
    selectDate.value = value
  }
}
</script>

<template>
  <div class="wrapper">
    <sue-calendar :fullscreen="false" @panel-change="onPanelChange" @select="onSelect">
      <template #fullCellRender="{ date, info }">
        <template v-if="info.type === 'date'">
          <div class="dateCell" :class="{ current: selectDate.isSame(date, 'date'), today: date.isSame(dayjs(), 'date') }">
            <div class="text">
              <span :class="{ weekend: getCellDate(date).isWeekend, gray: !panelDate.isSame(date, 'month') }">
                {{ date.get('date') }}
              </span>
              <template v-if="info.type === 'date'">
                <div class="lunar">
                  {{ getCellDate(date).displayHoliday || getCellDate(date).solarTerm || getCellDate(date).lunar }}
                </div>
              </template>
            </div>
          </div>
        </template>
        <template v-else-if="info.type === 'month'">
          <div class="monthCell" :class="{ monthCellCurrent: selectDate.isSame(date, 'month') }">
            {{ date.get('month') + 1 }}月（{{ getCellMonth(date) }} 月）
          </div>
        </template>
      </template>
      <template #headerRender="{ value, type, onChange, onTypeChange }">
        <sue-row justify="end" :gutter="8" style="padding: 8px;">
          <sue-col>
            <sue-select size="small" :options="getOptions(value)" :value="value.year()" @change="(newYear) => onHeaderChange(value.clone().year(newYear), onChange)" />
          </sue-col>
          <sue-col>
            <sue-select size="small" :options="getMonthOptions(value)" :value="value.month()" @change="(newMonth) => onHeaderChange(value.clone().month(newMonth), onChange)" />
          </sue-col>
          <sue-col>
            <sue-radio-group size="small" :value="type" @change="(e) => onTypeChange(e.target.value)">
              <sue-radio-button value="month">
                月
              </sue-radio-button>
              <sue-radio-button value="year">
                年
              </sue-radio-button>
            </sue-radio-group>
          </sue-col>
        </sue-row>
      </template>
    </sue-calendar>
  </div>
</template>

<style scoped>
.wrapper {
  width: 450px;
  border: 1px solid v-bind('token.colorBorder');
  border-radius: 4px;
  padding: 5px;
}
.dateCell {
  position: relative;
}
.dateCell::before {
  content: '';
  position: absolute;
  inset-inline-start: 0;
  inset-inline-end: 0;
  top: 0;
  bottom: 0;
  margin: auto;
  max-width: 40px;
  max-height: 40px;
  background: transparent;
  transition: background-color 300ms;
  border-radius: 4px;
  border: 1px solid transparent;
  box-sizing: border-box;
}
.dateCell:hover::before {
  background: rgba(0, 0, 0, 0.04);
}
.current {
  color: v-bind('token.colorTextLightSolid');
}
.current::before {
  background: v-bind('token.colorPrimary');
}
.current:hover::before {
  background: v-bind('token.colorPrimary');
  opacity: 0.8;
}
.today::before {
  border: 1px solid v-bind('token.colorPrimary');
}
.text {
  position: relative;
  z-index: 1;
}
.lunar {
  color: v-bind('token.colorTextDescription');
  font-size: 12px;
}
.weekend {
  color: v-bind('token.colorError');
  &.gray {
    opacity: 0.4;
  }
}
.current .lunar,
.current .weekend {
  color: v-bind('token.colorTextLightSolid');
}
.monthCell {
  width: 120px;
  color: #000;
  border-radius: 4px;
  padding: 5px 0;
}
.monthCell:hover {
  background: rgba(0, 0, 0, 0.04);
}
.monthCellCurrent {
  color: v-bind('token.colorTextLightSolid');
  background: v-bind('token.colorPrimary');
}
.monthCellCurrent:hover {
  background: v-bind('token.colorPrimary');
  opacity: 0.8;
}
</style>
```
### Show Week
Show week number in fullscreen calendar by setting `showWeek` prop to `true`.
```vue
<template>
  <sue-calendar fullscreen show-week />
  <br>
  <sue-calendar :fullscreen="false" show-week />
</template>
```
### Customize Header
Customize Calendar header content.
```vue
<script setup lang="ts">
import type { Dayjs } from 'dayjs'
import { theme } from '@w-sue/design-web-vue'
import dayjs from 'dayjs'
import dayLocaleData from 'dayjs/plugin/localeData'
import 'dayjs/locale/zh-cn'

dayjs.extend(dayLocaleData)

const { token } = theme.useToken()
function getYearOptions(value: Dayjs) {
  const year = value.year()

  const yearOptions = Array.from({ length: 20 }, (_, i) => {
    const label = year - 10 + i
    return { label, value: label }
  })
  return yearOptions
}

function getMonthOptions(value: Dayjs) {
  const monthOptions = value
    .localeData()
    .monthsShort()
    .map((label, index) => ({
      label,
      value: index,
    }))
  return monthOptions
}
</script>

<template>
  <div class="wrapStyle">
    <sue-calendar :fullscreen="false">
      <template #headerRender="{ value, type, onChange, onTypeChange }">
        <div style="padding: 8px;">
          <sue-editable-text :level="4">
            Custom header
          </sue-editable-text>
          <sue-flex gap="8">
            <sue-radio-group size="small" :value="type" @change="(e) => onTypeChange(e.target.value)">
              <sue-radio-button value="month">
                Month
              </sue-radio-button>
              <sue-radio-button value="year">
                Year
              </sue-radio-button>
            </sue-radio-group>
            <sue-select
              size="small"
              :popup-match-select-width="false"
              :value="value.year()"
              :options="getYearOptions(value)"
              @change="(newYear) => onChange(value.clone().year(newYear))"
            />
            <sue-select
              size="small"
              :popup-match-select-width="false"
              :value="value.month()"
              :options="getMonthOptions(value)"
              @change="(newMonth) => onChange(value.clone().month(newMonth))"
            />
          </sue-flex>
        </div>
      </template>
    </sue-calendar>
  </div>
</template>

<style scoped>
.wrapStyle {
  width: 300px;
  border: 1px solid v-bind('token.colorBorder');
  border-radius: 8px;
}
</style>
```
### Custom semantic dom styling
You can customize the [semantic dom](#semantic-dom) style of Calendar by passing objects/functions through `classes` and `styles`.
```vue
<script setup lang="ts">
import type { CalendarProps } from '@w-sue/design-web-vue'
import type { Dayjs } from 'dayjs'

const classes = {
  root: 'custom-calendar-root',
}

const stylesObject: CalendarProps<Dayjs>['styles'] = {
  root: {
    borderRadius: '8px',
    width: '600px',
  },
}

const stylesFunction: CalendarProps<Dayjs>['styles'] = (info) => {
  if (info.props.fullscreen) {
    return {
      root: {
        border: '2px solid #BDE3C3',
        borderRadius: '10px',
        backgroundColor: 'rgba(189,227,195, 0.3)',
      },
    } satisfies CalendarProps<Dayjs>['styles']
  }
}
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-calendar :fullscreen="false" :classes="classes" :styles="stylesObject" />
    <sue-calendar :classes="classes" :styles="stylesFunction" />
  </sue-flex>
</template>

<style scoped>
.custom-calendar-root {
  padding: 10px;
  background-color: #e6f4ff;
}
</style>
```

## API

### Props

Common props ref：[Common props](/docs/vue/common-props)

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| prefixCls | - | string | - | - |
| rootClass | - | string | - | - |
| classes | Customize class for each semantic structure inside the component. Supports object or function. | CalendarClassNamesType&lt;DateType&gt; | - | - |
| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | CalendarStylesType&lt;DateType&gt; | - | - |
| locale | The calendar's locale | typeof enUS | [(default)] | - |
| validRange | To set valid range | [DateType, DateType] | - | - |
| disabledDate | Function that specifies the dates that cannot be selected, `currentDate` is same dayjs object as `value` prop which you [shouldn't mutate it] | (date: DateType) =&gt; boolean | - | - |
| cellRender | Customize cell content | (date: DateType, info: any) =&gt; VueNode | - | - |
| fullCellRender | Customize cell content | (date: DateType, info: any) =&gt; VueNode | - | - |
| headerRender | Render custom header in panel | HeaderRender&lt;DateType&gt; | - | - |
| value | The current selected date, support `v-model:value` | DateType | - | - |
| defaultValue | The date selected by default | DateType | - | - |
| mode | The display mode of the calendar | CalendarMode | `month` | - |
| fullscreen | Whether to display in full-screen | boolean | true | - |
| showWeek | Whether to display week number | boolean | false | - |

### Events

| Event | Description | Type | Version |
| --- | --- | --- | --- |
| change | Callback for when date changes | (date: DateType) =&gt; void | - |
| update:value | - | (date: DateType) =&gt; void | - |
| panelChange | Callback for when panel changes | (date: DateType, mode: CalendarMode) =&gt; void | - |
| select | Callback for when a date is selected, include source info | (date: DateType, selectInfo: SelectInfo) =&gt; void | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| cellRender | Customize cell content | (ctx: &#123; date: AnyObject, info: any &#125;) =&gt; any | - |
| fullCellRender | Customize cell content | (ctx: &#123; date: AnyObject, info: any &#125;) =&gt; any | - |
| headerRender | Render custom header in panel | (config: &#123; value: AnyObject, type: CalendarMode, onChange: (date: AnyObject) =&gt; void, onTypeChange: (type: CalendarMode) =&gt; void &#125;) =&gt; any | - |

## Semantic DOM 

<demo src="./demo/_semantic.vue" simplify></demo>

## Design Token

<ComponentTokenTable component="Calendar" />

See [Customize Theme](/docs/vue/customize-theme) to learn how to use Design Token.
