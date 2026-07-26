<docs lang="zh-CN">
迷你版本。
</docs>

<docs lang="en-US">
Mini size pagination.
</docs>

<script setup lang="ts">
import type { PaginationProps } from '@sue/design-web-vue'

const showTotal: PaginationProps['showTotal'] = total => `Total ${total} items`
</script>

<template>
  <yc-space direction="vertical" size="medium" style="width: 100%">
    <yc-pagination size="small" :total="50" />
    <yc-pagination size="small" :total="50" show-size-changer show-quick-jumper />
    <yc-pagination size="small" :total="50" :show-total="showTotal" />
    <yc-pagination
      size="small"
      :total="50"
      disabled
      :show-total="showTotal"
      show-size-changer
      show-quick-jumper
    />
  </yc-space>
</template>
