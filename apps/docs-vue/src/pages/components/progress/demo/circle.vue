<docs lang="zh-CN">
圈形的进度。
</docs>

<docs lang="en-US">
A circular progress bar.
</docs>

<template>
  <yc-flex gap="small" wrap>
    <yc-progress type="circle" :percent="75" />
    <yc-progress type="circle" :percent="70" status="exception" />
    <yc-progress type="circle" :percent="100" />
  </yc-flex>
</template>
