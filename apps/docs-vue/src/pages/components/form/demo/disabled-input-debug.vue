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
  <sue-form
    :model="model"
    :label-col="{ span: 6 }"
    :wrapper-col="{ span: 14 }"
    disabled
    style="max-width: 600px"
  >
    <sue-form-item label="Username" name="username">
      <sue-input v-model:value="model.username" />
    </sue-form-item>
    <sue-form-item label="Level" name="level">
      <sue-select v-model:value="model.level" :options="levelOptions" />
    </sue-form-item>
    <sue-form-item label="Count" name="count">
      <sue-input-number v-model:value="model.count" style="width: 100%" />
    </sue-form-item>
    <sue-form-item label="Button">
      <sue-button>Button</sue-button>
    </sue-form-item>
  </sue-form>
</template>
