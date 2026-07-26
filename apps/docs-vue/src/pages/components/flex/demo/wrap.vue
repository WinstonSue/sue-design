<docs lang="zh-CN">
自动换行。
</docs>

<docs lang="en-US">
Auto wrap line.
</docs>

<template>
  <yc-flex wrap="wrap" gap="small">
    <yc-button v-for="item in new Array(24)" :key="item" type="primary">
      Button
    </yc-button>
  </yc-flex>
</template>
