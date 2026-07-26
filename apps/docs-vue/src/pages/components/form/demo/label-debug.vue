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
  <yc-form
    name="label-ellipsis"
    :model="model"
    :label-col="{ span: 8 }"
    :wrapper-col="{ span: 16 }"
    style="max-width: 600px"
  >
    <yc-form-item name="username">
      <template #label>
        <yc-editable-text ellipsis>
          longtextlongtextlongtextlongtextlongtextlongtextlongtext
        </yc-editable-text>
      </template>
      <yc-input v-model:value="model.username" />
    </yc-form-item>

    <yc-form-item name="password">
      <template #label>
        <yc-editable-text ellipsis>
          longtext longtext longtext longtext longtext longtext longtext
        </yc-editable-text>
      </template>
      <yc-input-password v-model:value="model.password" />
    </yc-form-item>
  </yc-form>
</template>
