import { Ellipsis, Pencil, Settings } from '@lucide/vue'
<docs lang="zh-CN">
一种支持封面、头像、标题和描述信息的卡片。
</docs>

<docs lang="en-US">
A Card that supports `cover`, `avatar`, `title` and `description`.
</docs>

<script setup lang="ts">

</script>

<template>
  <sue-card style="width: 300px">
    <template #cover>
      <img
        draggable="false"
        alt="example"
        src="/demo/cover.svg"
      >
    </template>
    <template #actions>
      <Settings key="setting" />
      <Pencil key="edit" />
      <Ellipsis key="ellipsis" />
    </template>
    <sue-card-meta title="Card title" description="This is the description">
      <template #avatar>
        <sue-avatar src="/demo/avatar.svg" />
      </template>
    </sue-card-meta>
  </sue-card>
</template>
