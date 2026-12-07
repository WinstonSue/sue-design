<docs lang="zh-CN">
展示所有配置选项。
</docs>

<docs lang="en-US">
Show all configured prop.
</docs>

<script setup lang="ts">
import type { PaginationProps } from '@w-sue/design-web-vue'

const showTotal: PaginationProps['showTotal'] = total => `Total ${total} items`
</script>

<template>
  <sue-pagination
    :total="85"
    show-size-changer
    show-quick-jumper
    :show-total="showTotal"
  />
</template>
