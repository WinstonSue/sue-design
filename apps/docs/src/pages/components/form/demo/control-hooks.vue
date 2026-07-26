<docs lang="zh-CN">
通过表单实例方法与数据域交互。
</docs>

<docs lang="en-US">
Interact with form fields through form instance methods.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  note: '',
  gender: undefined as string | undefined,
  customizeGender: '',
})

const genderOptions = [
  { label: 'male', value: 'male' },
  { label: 'female', value: 'female' },
  { label: 'other', value: 'other' },
]

function handleGenderChange(value: string) {
  switch (value) {
    case 'male':
      model.note = 'Hi, man!'
      break
    case 'female':
      model.note = 'Hi, lady!'
      break
    case 'other':
      model.note = 'Hi there!'
      break
    default:
      break
  }
}

function handleFinish(values: any) {
  console.log(values)
}

function handleReset() {
  formRef.value?.resetFields?.()
}

function handleFill() {
  formRef.value?.setFieldsValue?.({ note: 'Hello world!', gender: 'male' })
}
</script>

<template>
  <yc-form
    ref="formRef"
    name="control-hooks"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    @finish="handleFinish"
  >
    <yc-form-item name="note" label="Note" :rules="[{ required: true }]">
      <yc-input v-model:value="model.note" />
    </yc-form-item>
    <yc-form-item name="gender" label="Gender" :rules="[{ required: true }]">
      <yc-select
        v-model:value="model.gender"
        allow-clear
        placeholder="Select a option and change input text above"
        :options="genderOptions"
        @change="handleGenderChange"
      />
    </yc-form-item>
    <yc-form-item v-if="model.gender === 'other'" name="customizeGender" label="Customize Gender" :rules="[{ required: true }]">
      <yc-input v-model:value="model.customizeGender" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-space>
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button html-type="button" @click="handleReset">
          Reset
        </yc-button>
        <yc-button type="link" html-type="button" @click="handleFill">
          Fill form
        </yc-button>
      </yc-space>
    </yc-form-item>
  </yc-form>
</template>
