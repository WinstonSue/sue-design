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
  <yc-config-provider
    :theme="{
      components: {
        Form: {
          labelColor: '#cf1322',
          itemMarginBottom: 20,
        },
      },
    }"
  >
    <yc-form :model="model" :label-col="{ span: 6 }" :wrapper-col="{ span: 18 }" style="max-width: 600px">
      <yc-form-item label="Username" name="username" :rules="[{ required: true }]">
        <yc-input v-model:value="model.username" />
      </yc-form-item>
      <yc-form-item label="Password" name="password" :rules="[{ required: true }]">
        <yc-input-password v-model:value="model.password" />
      </yc-form-item>
      <yc-form-item :label="null">
        <yc-button type="primary">
          Submit
        </yc-button>
      </yc-form-item>
    </yc-form>
  </yc-config-provider>
</template>
