<docs lang="zh-CN">
设置鼠标放在状态点上时显示的文字。
</docs>

<docs lang="en-US">
The badge will display `title` when hovered over, instead of `count`.
</docs>

<script setup lang="ts">
</script>

<template>
  <sue-space size="large">
    <sue-badge :count="5" title="Custom hover text">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
    <sue-badge :count="-5" title="Negative">
      <sue-avatar shape="square" size="large" />
    </sue-badge>
  </sue-space>
</template>
