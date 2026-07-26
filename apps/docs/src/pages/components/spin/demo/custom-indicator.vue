<docs lang="zh-CN">
使用自定义指示符。
</docs>

<docs lang="en-US">
Use custom loading indicator.
</docs>

<script setup lang="ts">
import { LoadingOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-flex align="center" gap="middle">
    <yc-spin size="small">
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </yc-spin>
    <yc-spin>
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </yc-spin>
    <yc-spin size="large">
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </yc-spin>
    <yc-spin>
      <template #indicator>
        <LoadingOutlined spin style="font-size: 48px" />
      </template>
    </yc-spin>
  </yc-flex>
</template>
