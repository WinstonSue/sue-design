<docs lang="zh-CN">
自动换行。
</docs>

<docs lang="en-US">
Auto wrap line.
</docs>

<template>
  <sue-flex wrap="wrap" gap="small">
    <sue-button v-for="item in new Array(24)" :key="item" type="primary">
      Button
    </sue-button>
  </sue-flex>
</template>
