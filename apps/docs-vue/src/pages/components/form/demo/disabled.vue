<docs lang="zh-CN">
表单整体禁用。
</docs>

<docs lang="en-US">
Disable all controls in a form.
</docs>

<script setup lang="ts">
import { reactive, ref } from 'vue'

const componentDisabled = ref(true)
const model = reactive({
  checkbox: true,
  radio: 'apple',
  input: '',
  select: undefined as string | undefined,
  switch: false,
})

const selectOptions = [{ label: 'Demo', value: 'demo' }]
</script>

<template>
  <yc-space direction="vertical" size="medium" style="width: 100%">
    <yc-checkbox v-model:checked="componentDisabled">
      Form disabled
    </yc-checkbox>
    <yc-form
      :model="model"
      layout="horizontal"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 14 }"
      :disabled="componentDisabled"
      style="max-width: 600px"
    >
      <yc-form-item label="Checkbox" name="checkbox">
        <yc-checkbox v-model:checked="model.checkbox">
          Checkbox
        </yc-checkbox>
      </yc-form-item>
      <yc-form-item label="Radio" name="radio">
        <yc-radio-group v-model:value="model.radio">
          <yc-radio value="apple">
            Apple
          </yc-radio>
          <yc-radio value="pear">
            Pear
          </yc-radio>
        </yc-radio-group>
      </yc-form-item>
      <yc-form-item label="Input" name="input">
        <yc-input v-model:value="model.input" />
      </yc-form-item>
      <yc-form-item label="Select" name="select">
        <yc-select v-model:value="model.select" :options="selectOptions" />
      </yc-form-item>
      <yc-form-item label="Switch" name="switch">
        <yc-switch v-model:checked="model.switch" />
      </yc-form-item>
      <yc-form-item label="Button">
        <yc-button>Button</yc-button>
      </yc-form-item>
    </yc-form>
  </yc-space>
</template>
