<docs lang="zh-CN">
适合放在较狭窄的区域内。
</docs>

<docs lang="en-US">
Appropriate for a narrow area.
</docs>

<template>
  <yc-flex vertical gap="small" style="width: 180px">
    <yc-progress :percent="30" size="small" />
    <yc-progress :percent="50" size="small" status="active" />
    <yc-progress :percent="70" size="small" status="exception" />
    <yc-progress :percent="100" size="small" />
  </yc-flex>
</template>
