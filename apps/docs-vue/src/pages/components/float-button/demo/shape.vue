<docs lang="zh-CN">
通过 `shape` 设置不同的形状。
</docs>

<docs lang="en-US">
Change the shape of the FloatButton with the `shape` property.
</docs>

<script setup lang="ts">
import { CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button shape="circle" type="primary" style="inset-inline-end: 94px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </sue-float-button>
  <sue-float-button shape="square" type="primary" style="inset-inline-end: 24px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </sue-float-button>
</template>
