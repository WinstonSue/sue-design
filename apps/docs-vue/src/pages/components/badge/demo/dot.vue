<docs lang="zh-CN">
没有具体的数字。
</docs>

<docs lang="en-US">
This will simply display a red badge, without a specific count. If count equals 0, it won't display the dot.
</docs>

<script setup lang="ts">
import { NotificationOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space>
    <sue-badge dot>
      <NotificationOutlined style="font-size: 16px" />
    </sue-badge>
    <sue-badge dot>
      <a href="#">Link something</a>
    </sue-badge>
  </sue-space>
</template>
