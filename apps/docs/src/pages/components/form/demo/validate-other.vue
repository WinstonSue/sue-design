<docs lang="zh-CN">
其他类型控件的校验示例。
</docs>

<docs lang="en-US">
Validation with other form controls.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  select: undefined as string | undefined,
  selectMultiple: [] as string[],
  inputNumber: 3,
  switch: false,
  slider: 30,
  radioGroup: 'a',
  radioButton: 'a',
  checkboxGroup: ['A', 'B'],
  rate: 3.5,
})

const selectOptions = [
  { label: 'China', value: 'china' },
  { label: 'U.S.A', value: 'usa' },
]

const colorOptions = [
  { label: 'Red', value: 'red' },
  { label: 'Green', value: 'green' },
  { label: 'Blue', value: 'blue' },
]

const checkboxOptions = [
  { label: 'A', value: 'A' },
  { label: 'B', value: 'B', disabled: true },
  { label: 'C', value: 'C' },
  { label: 'D', value: 'D' },
  { label: 'E', value: 'E' },
  { label: 'F', value: 'F' },
]

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <yc-form
    name="validate_other"
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <yc-form-item label="Plain Text">
      <span class="ant-form-text">China</span>
    </yc-form-item>
    <yc-form-item
      name="select"
      label="Select"
      has-feedback
      :rules="[{ required: true, message: 'Please select your country!' }]"
    >
      <yc-select v-model:value="model.select" placeholder="Please select a country" :options="selectOptions" />
    </yc-form-item>

    <yc-form-item
      name="selectMultiple"
      label="Select[multiple]"
      :rules="[{ required: true, message: 'Please select your favourite colors!', type: 'array' }]"
    >
      <yc-select v-model:value="model.selectMultiple" mode="multiple" placeholder="Please select favourite colors" :options="colorOptions" />
    </yc-form-item>

    <yc-form-item label="InputNumber">
      <yc-form-item name="inputNumber" no-style>
        <yc-input-number v-model:value="model.inputNumber" :min="1" :max="10" />
      </yc-form-item>
      <span class="ant-form-text" style="margin-inline-start: 8px">machines</span>
    </yc-form-item>

    <yc-form-item name="switch" label="Switch">
      <yc-switch v-model:checked="model.switch" />
    </yc-form-item>

    <yc-form-item name="slider" label="Slider">
      <yc-slider v-model:value="model.slider" :marks="{ 0: 'A', 20: 'B', 40: 'C', 60: 'D', 80: 'E', 100: 'F' }" />
    </yc-form-item>

    <yc-form-item name="radioGroup" label="Radio.Group">
      <yc-radio-group v-model:value="model.radioGroup">
        <yc-radio value="a">
          item 1
        </yc-radio>
        <yc-radio value="b">
          item 2
        </yc-radio>
        <yc-radio value="c">
          item 3
        </yc-radio>
      </yc-radio-group>
    </yc-form-item>

    <yc-form-item
      name="radioButton"
      label="Radio.Button"
      :rules="[{ required: true, message: 'Please pick an item!' }]"
    >
      <yc-radio-group v-model:value="model.radioButton">
        <yc-radio-button value="a">
          item 1
        </yc-radio-button>
        <yc-radio-button value="b">
          item 2
        </yc-radio-button>
        <yc-radio-button value="c">
          item 3
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>

    <yc-form-item name="checkboxGroup" label="Checkbox.Group">
      <yc-checkbox-group v-model:value="model.checkboxGroup" :options="checkboxOptions" />
    </yc-form-item>

    <yc-form-item name="rate" label="Rate">
      <yc-rate v-model:value="model.rate" />
    </yc-form-item>

    <yc-form-item :label="null">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
