<docs lang="zh-CN">
设置 `trigger` 属性即可开启菜单模式。提供 `hover` 和 `click` 两种触发方式。
</docs>

<docs lang="en-US">
Open menu mode with `trigger`, which could be `hover` or `click`.
</docs>

<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-float-button-group
    trigger="click"
    type="primary"
    shape="square"
    style="inset-inline-end: 24px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>

  <sue-float-button-group
    trigger="hover"
    type="primary"
    style="inset-inline-end: 94px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <sue-float-button />
    <sue-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </sue-float-button>
  </sue-float-button-group>
</template>

<style scoped>

</style>
