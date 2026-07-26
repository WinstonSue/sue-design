<docs lang="zh-CN">
最简单的用法，浮层的大小由内容区域决定。
</docs>

<docs lang="en-US">
The most basic example. The size of the floating layer depends on the contents region.
</docs>

<template>
  <sue-popover title="Title">
    <template #content>
      <div>
        <p>Content</p>
        <p>Content</p>
      </div>
    </template>
    <sue-button type="primary">
      Hover me
    </sue-button>
  </sue-popover>
</template>

<style scoped>
:global(.sue-popover-content p) {
  margin: 0;
}
</style>
