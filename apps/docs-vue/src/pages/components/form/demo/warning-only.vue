<docs lang="zh-CN">
使用 warningOnly 规则展示非阻塞提示。
</docs>

<docs lang="en-US">
Use warningOnly rules without blocking submit.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { reactive, shallowRef } from 'vue'

const formRef = shallowRef<FormInstance>()
const model = reactive({
  url: '',
})

const rules = [
  { required: true },
  { type: 'url', warningOnly: true },
  { type: 'string', min: 6 },
]

function handleFinish() {
  message.success('Submit success!')
}

function handleFinishFailed() {
  message.error('Submit failed!')
}

function handleFill() {
  formRef.value?.setFieldsValue?.({ url: 'https://taobao.com/' })
}
</script>

<template>
  <yc-form
    ref="formRef"
    layout="vertical"
    :model="model"
    @finish="handleFinish"
    @finish-failed="handleFinishFailed"
  >
    <yc-form-item name="url" label="URL" :rules="rules">
      <yc-input v-model:value="model.url" placeholder="input placeholder" />
    </yc-form-item>
    <yc-form-item :label="null">
      <yc-space>
        <yc-button type="primary" html-type="submit">
          Submit
        </yc-button>
        <yc-button html-type="button" @click="handleFill">
          Fill
        </yc-button>
      </yc-space>
    </yc-form-item>
  </yc-form>
</template>
