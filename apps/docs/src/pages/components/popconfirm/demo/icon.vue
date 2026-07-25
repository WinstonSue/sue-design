<docs lang="zh-CN">
自定义提示 `icon`。
</docs>

<docs lang="en-US">
Set `icon` props to customize the icon.
</docs>

<script setup lang="ts">
import { QuestionCircleOutlined } from '@ylib/design-web'
</script>

<template>
  <yc-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
  >
    <template #icon>
      <QuestionCircleOutlined style="color: red" />
    </template>
    <yc-button danger>
      Delete
    </yc-button>
  </yc-popconfirm>
</template>
