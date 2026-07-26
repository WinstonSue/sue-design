<docs lang="zh-CN">
通常用于消息提示。
</docs>

<docs lang="en-US">
Usually used for reminders and notifications.
</docs>

<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space :size="24">
    <yc-badge :count="1">
      <yc-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
    </yc-badge>
    <yc-badge dot>
      <yc-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </yc-avatar>
    </yc-badge>
  </yc-space>
</template>
