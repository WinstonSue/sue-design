<docs lang="zh-CN">
表单尺寸联动展示。
</docs>

<docs lang="en-US">
Change form size for built-in controls.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  size: 'medium',
  input: '',
  select: undefined as string | undefined,
  switch: true,
})

const selectOptions = [{ label: 'Demo', value: 'demo' }]
</script>

<template>
  <yc-form
    :model="model"
    layout="horizontal"
    :label-col="{ span: 4 }"
    :wrapper-col="{ span: 14 }"
    :size="model.size as any"
    style="max-width: 600px"
  >
    <yc-form-item label="Form Size" name="size">
      <yc-radio-group v-model:value="model.size">
        <yc-radio-button value="small">
          Small
        </yc-radio-button>
        <yc-radio-button value="medium">
          Middle
        </yc-radio-button>
        <yc-radio-button value="large">
          Large
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Input" name="input">
      <yc-input v-model:value="model.input" />
    </yc-form-item>
    <yc-form-item label="Select" name="select">
      <yc-select v-model:value="model.select" :options="selectOptions" />
    </yc-form-item>
    <yc-form-item label="InputNumber" name="number">
      <yc-input-number style="width: 100%" />
    </yc-form-item>
    <yc-form-item label="Switch" name="switch">
      <yc-switch v-model:checked="model.switch" />
    </yc-form-item>
    <yc-form-item label="Button">
      <yc-button>Button</yc-button>
    </yc-form-item>
  </yc-form>
</template>
