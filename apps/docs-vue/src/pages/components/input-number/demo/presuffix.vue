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
  <yc-flex vertical gap="middle">
    <yc-input-number prefix="￥" style="width: 100%;" />

    <yc-space-compact block>
      <yc-space-addon>
        <UserOutlined />
      </yc-space-addon>
      <yc-input-number prefix="￥" style="width: 100%;" />
    </yc-space-compact>

    <yc-input-number prefix="￥" disabled style="width: 100%;" />

    <yc-input-number suffix="RMB" style="width: 100%;" />
  </yc-flex>
</template>
