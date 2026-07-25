<docs lang="zh-CN">
label 可换行展示。
</docs>

<docs lang="en-US">
Allow label text to wrap.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
  password1: '',
})
</script>

<template>
  <yc-form
    name="wrap"
    :model="model"
    :label-col="{ flex: '110px' }"
    label-align="left"
    label-wrap
    :wrapper-col="{ flex: 1 }"
    :colon="false"
    style="max-width: 600px"
  >
    <yc-form-item label="Normal label" name="username" :rules="[{ required: true }]">
      <yc-input v-model:value="model.username" />
    </yc-form-item>

    <yc-form-item label="A super long label text" name="password" :rules="[{ required: true }]">
      <yc-input v-model:value="model.password" />
    </yc-form-item>

    <yc-form-item label="A super long label text" name="password1">
      <yc-input v-model:value="model.password1" />
    </yc-form-item>

    <yc-form-item label=" ">
      <yc-button type="primary" html-type="submit">
        Submit
      </yc-button>
    </yc-form-item>
  </yc-form>
</template>
