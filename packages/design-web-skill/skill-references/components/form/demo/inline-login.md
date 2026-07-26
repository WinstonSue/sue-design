# Inline Login Form

## Description (en-US)

Inline login form.

## Source

```vue
<script setup lang="ts">
import { LockOutlined, UserOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
})

function handleFinish(values: any) {
  console.log('Finish:', values)
}
</script>

<template>
  <yc-form name="horizontal_login" layout="inline" :model="model" @finish="handleFinish">
    <yc-form-item name="username" :rules="[{ required: true, message: 'Please input your username!' }]">
      <yc-input v-model:value="model.username" placeholder="Username">
        <template #prefix>
          <UserOutlined />
        </template>
      </yc-input>
    </yc-form-item>
    <yc-form-item name="password" :rules="[{ required: true, message: 'Please input your password!' }]">
      <yc-input v-model:value="model.password" type="password" placeholder="Password">
        <template #prefix>
          <LockOutlined />
        </template>
      </yc-input>
    </yc-form-item>
    <yc-form-item>
      <yc-button type="primary" html-type="submit">
        Log in
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
```
