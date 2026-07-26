<docs lang="zh-CN">
组件 Token 示例。
</docs>

<docs lang="en-US">
Component token demo.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
})
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Form: {
          labelColor: '#cf1322',
          itemMarginBottom: 20,
        },
      },
    }"
  >
    <sue-form :model="model" :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }" style="max-width: 600px">
      <sue-form-item label="Username" name="username" :rules="[{ required: true }]">
        <sue-input v-model:value="model.username" />
      </sue-form-item>
      <sue-form-item label="Password" name="password" :rules="[{ required: true }]">
        <sue-input-password v-model:value="model.password" />
      </sue-form-item>
      <sue-form-item :label="null">
        <sue-button type="primary">
          Submit
        </sue-button>
      </sue-form-item>
    </sue-form>
  </sue-config-provider>
</template>
