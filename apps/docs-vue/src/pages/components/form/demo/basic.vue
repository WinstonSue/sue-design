<docs lang="zh-CN">
基础表单用法。
</docs>

<docs lang="en-US">
Basic form usage.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const model = reactive({
  username: '',
  password: '',
  remember: true,
})
function handleFinished(values: any) {
  console.log('Success:', values)
}
function handleFinishFailed(errorInfo: any) {
  console.log('Failed:', errorInfo)
}
const formRef = shallowRef<FormInstance>()
</script>

<template>
  <yc-form
    ref="formRef"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
    auto-complete="off"
    @finish="handleFinished"
    @finish-failed="handleFinishFailed"
  >
    <yc-form-item name="username" label="Username" :rules="[{ required: true, message: 'Please input your username!' }]">
      <yc-input v-model:value="model.username" />
    </yc-form-item>
    <yc-form-item name="password" label="Password" :rules="[{ required: true, message: 'Please input your password!' }]">
      <yc-input-password v-model:value="model.password" />
    </yc-form-item>
    <yc-form-item name="remember" :label="null">
      <yc-checkbox v-model:checked="model.remember">
        Remember me!
      </yc-checkbox>
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
