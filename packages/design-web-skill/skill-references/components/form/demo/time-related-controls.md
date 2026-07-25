# Time-related Controls

## Description (en-US)

Time-related controls with validation and submit.

## Source

```vue
<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  datePicker: null as any,
  dateTimePicker: null as any,
  monthPicker: null as any,
  rangePicker: [] as any[],
  rangeTimePicker: [] as any[],
  timePicker: null as any,
})

const itemRules = [{ type: 'object' as const, required: true, message: 'Please select time!' }]
const rangeRules = [{ type: 'array' as const, required: true, message: 'Please select time!' }]

function handleFinish(values: any) {
  const rangeValue = values.rangePicker || []
  const rangeTimeValue = values.rangeTimePicker || []
  const result = {
    ...values,
    datePicker: values.datePicker?.format('YYYY-MM-DD'),
    dateTimePicker: values.dateTimePicker?.format('YYYY-MM-DD HH:mm:ss'),
    monthPicker: values.monthPicker?.format('YYYY-MM'),
    rangePicker: rangeValue.map((v: any) => v.format('YYYY-MM-DD')),
    rangeTimePicker: rangeTimeValue.map((v: any) => v.format('YYYY-MM-DD HH:mm:ss')),
    timePicker: values.timePicker?.format('HH:mm:ss'),
  }
  console.log('Received values of form: ', result)
}
</script>

<template>
  <yc-form
    name="time_related_controls"
    :model="model"
    :label-col="{ xs: { span: 24 }, sm: { span: 8 } }"
    :wrapper-col="{ xs: { span: 24 }, sm: { span: 16 } }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <yc-form-item name="datePicker" label="DatePicker" :rules="itemRules">
      <yc-date-picker v-model:value="model.datePicker" style="width: 100%" />
    </yc-form-item>
    <yc-form-item name="dateTimePicker" label="DatePicker[showTime]" :rules="itemRules">
      <yc-date-picker v-model:value="model.dateTimePicker" show-time format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
    </yc-form-item>
    <yc-form-item name="monthPicker" label="MonthPicker" :rules="itemRules">
      <yc-date-picker v-model:value="model.monthPicker" picker="month" style="width: 100%" />
    </yc-form-item>
    <yc-form-item name="rangePicker" label="RangePicker" :rules="rangeRules">
      <yc-range-picker v-model:value="model.rangePicker" style="width: 100%" />
    </yc-form-item>
    <yc-form-item name="rangeTimePicker" label="RangePicker[showTime]" :rules="rangeRules">
      <yc-range-picker v-model:value="model.rangeTimePicker" show-time format="YYYY-MM-DD HH:mm:ss" style="width: 100%" />
    </yc-form-item>
    <yc-form-item name="timePicker" label="TimePicker" :rules="itemRules">
      <yc-time-picker v-model:value="model.timePicker" style="width: 100%" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
```
