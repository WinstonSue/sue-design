<docs lang="zh-CN">
圈形的进度。
</docs>

<docs lang="en-US">
A circular progress bar.
</docs>

<template>
  <sue-flex gap="small" wrap>
    <sue-progress type="circle" :percent="75" />
    <sue-progress type="circle" :percent="70" status="exception" />
    <sue-progress type="circle" :percent="100" />
  </sue-flex>
</template>
