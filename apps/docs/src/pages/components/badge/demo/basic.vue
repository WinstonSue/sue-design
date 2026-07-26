<docs lang="zh-CN">
简单的徽章展示，当 `count` 为 `0` 时，默认不显示，但是可以使用 `showZero` 修改为显示。
</docs>

<docs lang="en-US">
Simplest Usage. Badge will be hidden when `count` is `0`, but we can use `showZero` to show it.
</docs>

<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space size="medium">
    <yc-badge :count="5">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge :count="0" show-zero>
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge>
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
      <yc-avatar shape="square" size="large" />
    </yc-badge>
  </yc-space>
</template>
