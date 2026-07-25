<docs lang="zh-CN">
最简单的用法，浮层的大小由内容区域决定。
</docs>

<docs lang="en-US">
The most basic example. The size of the floating layer depends on the contents region.
</docs>

<template>
  <yc-popover title="Title">
    <template #content>
      <div>
        <p>Content</p>
        <p>Content</p>
      </div>
    </template>
    <yc-button type="primary">
      Hover me
    </yc-button>
  </yc-popover>
</template>

<style scoped>
:global(.yc-popover-content p) {
  margin: 0;
}
</style>
