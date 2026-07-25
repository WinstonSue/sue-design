<docs lang="zh-CN">
标准的进度条。
</docs>

<docs lang="en-US">
A standard progress bar.
</docs>

<template>
  <yc-flex gap="small" vertical>
    <yc-progress :percent="30" />
    <yc-progress :percent="50" status="active" />
    <yc-progress :percent="70" status="exception" />
    <yc-progress :percent="100" />
    <yc-progress :percent="50" :show-info="false" />
  </yc-flex>
</template>
