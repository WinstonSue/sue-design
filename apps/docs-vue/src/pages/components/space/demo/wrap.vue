<docs lang="zh-CN">
自动换行。
</docs>

<docs lang="en-US">
Auto wrap.
</docs>

<template>
  <sue-space :size="[8, 16]" wrap>
    <sue-button v-for="item in 20" :key="item">
      Button
    </sue-button>
  </sue-space>
</template>
