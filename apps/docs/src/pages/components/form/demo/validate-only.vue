<docs lang="zh-CN">
仅校验，不更新校验状态。
</docs>

<docs lang="en-US">
Validate only without triggering UI status updates.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  username: '',
  password: '',
})

async function handleValidateOnly() {
  try {
    await formRef.value?.validateFields?.(['username', 'password'], { validateOnly: true })
    message.success('Validate only success')
  }
  catch {
    message.error('Validate only failed')
  }
}
</script>

<template>
  <yc-form ref="formRef" layout="vertical" :model="model" style="max-width: 600px">
    <yc-form-item name="username" label="Username" :rules="[{ required: true }]">
      <yc-input v-model:value="model.username" placeholder="username" />
    </yc-form-item>
    <yc-form-item name="password" label="Password" :rules="[{ required: true }]">
      <yc-input-password v-model:value="model.password" placeholder="password" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-space>
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button html-type="button" @click="handleValidateOnly">
          Validate Only
        </yc-button>
      </yc-space>
    </yc-form-item>
  </yc-form>
</template>
