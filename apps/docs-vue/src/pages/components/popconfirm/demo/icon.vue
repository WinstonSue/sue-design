import { CircleHelp } from '@lucide/vue'
<docs lang="zh-CN">
自定义提示 `icon`。
</docs>

<docs lang="en-US">
Set `icon` props to customize the icon.
</docs>

<script setup lang="ts">

</script>

<template>
  <sue-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
  >
    <template #icon>
      <CircleHelp style="color: red" />
    </template>
    <sue-button danger>
      Delete
    </sue-button>
  </sue-popconfirm>
</template>
