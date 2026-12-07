<docs lang="zh-CN">
根据状态动态切换校验规则。
</docs>

<docs lang="en-US">
Toggle validation rules dynamically.
</docs>

<script setup lang="ts">
import type { FormInstance } from '@w-sue/design-web-vue'
import { reactive, ref, shallowRef, watch } from 'vue'

const formRef = shallowRef<FormInstance>()
const checkNick = ref(false)
const model = reactive({
  username: '',
  nickname: '',
})

watch(checkNick, () => {
  formRef.value?.validateFields?.(['nickname'])
})

async function handleCheck() {
  try {
    const values = await formRef.value?.validateFields?.()
    console.log('Success:', values)
  }
  catch (errorInfo) {
    console.log('Failed:', errorInfo)
  }
}
</script>

<template>
  <sue-form ref="formRef" name="dynamic_rule" :model="model" style="max-width: 600px">
    <sue-form-item
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 8 }"
      name="username"
      label="Name"
      :rules="[{ required: true, message: 'Please input your name' }]"
    >
      <sue-input v-model:value="model.username" placeholder="Please input your name" />
    </sue-form-item>
    <sue-form-item
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 8 }"
      name="nickname"
      label="Nickname"
      :rules="[{ required: checkNick, message: 'Please input your nickname' }]"
    >
      <sue-input v-model:value="model.nickname" placeholder="Please input your nickname" />
    </sue-form-item>
    <sue-form-item :label-col="{ span: 4 }" :wrapper-col="{ span: 8, offset: 4 }">
      <sue-checkbox v-model:checked="checkNick">
        Nickname is required
      </sue-checkbox>
    </sue-form-item>
    <sue-form-item :label-col="{ span: 4 }" :wrapper-col="{ span: 8, offset: 4 }">
      <sue-button type="primary" @click="handleCheck">
        Check
      </sue-button>
    </sue-form-item>
  </sue-form>
</template>
