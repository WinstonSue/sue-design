<docs lang="zh-CN">
设置鼠标放在状态点上时显示的文字。
</docs>

<docs lang="en-US">
The badge will display `title` when hovered over, instead of `count`.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-space size="large">
    <yc-badge :count="5" title="Custom hover text">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge :count="-5" title="Negative">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
  </yc-space>
</template>
