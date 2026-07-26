<docs lang="zh-CN">
使用嵌套路径为字段命名。
</docs>

<docs lang="en-US">
Use nested paths for field names.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  user: {
    name: '',
    contact: {
      email: '',
    },
  },
  addresses: [
    { city: '', street: '' },
  ],
})
</script>

<template>
  <yc-form layout="vertical" :model="model" style="max-width: 600px">
    <yc-form-item :name="['user', 'name']" label="User Name" :rules="[{ required: true }]">
      <yc-input v-model:value="model.user.name" />
    </yc-form-item>
    <yc-form-item :name="['user', 'contact', 'email']" label="Email" :rules="[{ type: 'email' }]">
      <yc-input v-model:value="model.user.contact.email" />
    </yc-form-item>
    <yc-form-item label="Address">
      <yc-space direction="vertical" style="width: 100%">
        <yc-form-item :name="['addresses', 0, 'city']" label="City" :rules="[{ required: true }]">
          <yc-input v-model:value="model.addresses[0].city" />
        </yc-form-item>
        <yc-form-item :name="['addresses', 0, 'street']" label="Street">
          <yc-input v-model:value="model.addresses[0].street" />
        </yc-form-item>
      </yc-space>
    </yc-form-item>
  </yc-form>
</template>
