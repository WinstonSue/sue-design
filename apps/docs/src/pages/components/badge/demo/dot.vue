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
  <yc-space>
    <yc-badge dot>
      <NotificationOutlined style="font-size: 16px" />
    </yc-badge>
    <yc-badge dot>
      <a href="#">Link something</a>
    </yc-badge>
  </yc-space>
</template>
