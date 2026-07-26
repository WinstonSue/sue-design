<docs lang="zh-CN">
字段之间的依赖校验。
</docs>

<docs lang="en-US">
Validate fields based on other field values.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { reactive, shallowRef, watch } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  password: '',
  password2: '',
})

watch(
  () => model.password,
  () => {
    if (model.password2) {
      formRef.value?.validateFields?.(['password2'])
    }
  },
)

const confirmRules = [
  { required: true },
  {
    validator: async (_rule: any, value: string) => {
      if (!value || value === model.password) {
        return Promise.resolve()
      }
      return Promise.reject(new Error('The new password that you entered do not match!'))
    },
  },
]
</script>

<template>
  <yc-form
    ref="formRef"
    name="dependencies"
    :model="model"
    auto-complete="off"
    style="max-width: 600px"
    layout="vertical"
  >
    <yc-alert title="Try modify `Password2` and then modify `Password`" type="info" show-icon />

    <yc-form-item label="Password" name="password" :rules="[{ required: true }]">
      <yc-input v-model:value="model.password" />
    </yc-form-item>

    <yc-form-item label="Confirm Password" name="password2" :rules="confirmRules">
      <yc-input v-model:value="model.password2" />
    </yc-form-item>

    <div>
      <p>
        Only update when <code>password2</code> changed:
      </p>
      <pre>{{ JSON.stringify(model, null, 2) }}</pre>
    </div>
  </yc-form>
</template>
