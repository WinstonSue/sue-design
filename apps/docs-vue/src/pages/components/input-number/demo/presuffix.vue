<docs lang="zh-CN">
在输入框上添加前缀或后缀图标。
</docs>

<docs lang="en-US">
Add a prefix or suffix inside input.
</docs>

<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex vertical gap="middle">
    <sue-input-number prefix="￥" style="width: 100%;" />

    <sue-space-compact block>
      <sue-space-addon>
        <UserOutlined />
      </sue-space-addon>
      <sue-input-number prefix="￥" style="width: 100%;" />
    </sue-space-compact>

    <sue-input-number prefix="￥" disabled style="width: 100%;" />

    <sue-input-number suffix="RMB" style="width: 100%;" />
  </sue-flex>
</template>
