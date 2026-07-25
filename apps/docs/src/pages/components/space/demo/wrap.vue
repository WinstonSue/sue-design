<docs lang="zh-CN">
自动换行。
</docs>

<docs lang="en-US">
Auto wrap.
</docs>

<template>
  <yc-space :size="[8, 16]" wrap>
    <yc-button v-for="item in 20" :key="item">
      Button
    </yc-button>
  </yc-space>
</template>
