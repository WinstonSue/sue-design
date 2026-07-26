<docs lang="zh-CN">
登录表单示例。
</docs>

<docs lang="en-US">
Login form example.
</docs>

<script setup lang="ts">
import { LockOutlined, UserOutlined } from '@sue/design-web-vue'
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
  remember: true,
})

function handleFinish(values: any) {
  console.log('Received values of form: ', values)
}
</script>

<template>
  <yc-form name="login" :model="model" style="max-width: 360px" @finish="handleFinish">
    <yc-form-item
      name="username"
      :rules="[{ required: true, message: 'Please input your Username!' }]"
    >
      <yc-input v-model:value="model.username" placeholder="Username">
        <template #prefix>
          <UserOutlined />
        </template>
      </yc-input>
    </yc-form-item>
    <yc-form-item
      name="password"
      :rules="[{ required: true, message: 'Please input your Password!' }]"
    >
      <yc-input v-model:value="model.password" type="password" placeholder="Password">
        <template #prefix>
          <LockOutlined />
        </template>
      </yc-input>
    </yc-form-item>
    <yc-form-item>
      <yc-flex justify="space-between" align="center">
        <yc-form-item name="remember" no-style>
          <yc-checkbox v-model:checked="model.remember">
            Remember me
          </yc-checkbox>
        </yc-form-item>
        <a href="">
          Forgot password
        </a>
      </yc-flex>
    </yc-form-item>

    <yc-form-item>
      <yc-button block type="primary" html-type="submit">
        Log in
      </yc-button>
      or <a href="">Register now!</a>
    </yc-form-item>
  </yc-form>
</template>
