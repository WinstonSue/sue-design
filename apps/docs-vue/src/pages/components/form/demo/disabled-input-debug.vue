<docs lang="zh-CN">
禁用状态样式调试。
</docs>

<docs lang="en-US">
Disabled state debug.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: 'Antdv Next',
  level: 'normal',
  count: 2,
})

const levelOptions = [
  { label: 'Normal', value: 'normal' },
  { label: 'Admin', value: 'admin' },
]
</script>

<template>
  <yc-form
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
    disabled
    style="max-width: 600px"
  >
    <yc-form-item label="Username" name="username">
      <yc-input v-model:value="model.username" />
    </yc-form-item>
    <yc-form-item label="Level" name="level">
      <yc-select v-model:value="model.level" :options="levelOptions" />
    </yc-form-item>
    <yc-form-item label="Count" name="count">
      <yc-input-number v-model:value="model.count" style="width: 100%" />
    </yc-form-item>
    <yc-form-item label="Button">
      <yc-button>Button</yc-button>
    </yc-form-item>
  </yc-form>
</template>
