<docs lang="zh-CN">
混合使用水平与垂直布局。
</docs>

<docs lang="en-US">
Mix horizontal and vertical layouts in one page.
</docs>

<script setup lang="ts">
import { reactive } from 'vue'

const modelHorizontal = reactive({
  horizontal: '',
  vertical: '',
  vertical2: '',
})

const modelVertical = reactive({
  horizontal: '',
  vertical: '',
  vertical2: '',
})
</script>

<template>
  <yc-form name="layout-multiple-horizontal" layout="horizontal" :model="modelHorizontal">
    <yc-form-item
      label="horizontal"
      name="horizontal"
      :rules="[{ required: true }]"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
    >
      <yc-input v-model:value="modelHorizontal.horizontal" />
    </yc-form-item>
    <yc-form-item layout="vertical" label="vertical" name="vertical" :rules="[{ required: true }]">
      <yc-input v-model:value="modelHorizontal.vertical" />
    </yc-form-item>
    <yc-form-item layout="vertical" label="vertical2" name="vertical2" :rules="[{ required: true }]">
      <yc-input v-model:value="modelHorizontal.vertical2" />
    </yc-form-item>
  </yc-form>

  <yc-divider />

  <yc-form name="layout-multiple-vertical" layout="vertical" :model="modelVertical">
    <yc-form-item label="vertical" name="vertical" :rules="[{ required: true }]">
      <yc-input v-model:value="modelVertical.vertical" />
    </yc-form-item>
    <yc-form-item label="vertical2" name="vertical2" :rules="[{ required: true }]">
      <yc-input v-model:value="modelVertical.vertical2" />
    </yc-form-item>
    <yc-form-item
      layout="horizontal"
      label="horizontal"
      name="horizontal"
      :rules="[{ required: true }]"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
    >
      <yc-input v-model:value="modelVertical.horizontal" />
    </yc-form-item>
  </yc-form>
</template>
