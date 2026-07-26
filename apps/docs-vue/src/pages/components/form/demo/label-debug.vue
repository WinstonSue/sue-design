<docs lang="zh-CN">
label 省略展示调试。
</docs>

<docs lang="en-US">
Label ellipsis debug.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const model = reactive({
  username: '',
  password: '',
})
</script>

<template>
  <sue-form
    name="label-ellipsis"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
  >
    <sue-form-item name="username">
      <template #label>
        <sue-editable-text ellipsis>
          longtextlongtextlongtextlongtextlongtextlongtextlongtext
        </sue-editable-text>
      </template>
      <sue-input v-model:value="model.username" />
    </sue-form-item>

    <sue-form-item name="password">
      <template #label>
        <sue-editable-text ellipsis>
          longtext longtext longtext longtext longtext longtext longtext
        </sue-editable-text>
      </template>
      <sue-input-password v-model:value="model.password" />
    </sue-form-item>
  </sue-form>
</template>
