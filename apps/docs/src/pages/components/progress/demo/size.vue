<docs lang="zh-CN">
进度条尺寸。
</docs>

<docs lang="en-US">
The size of progress.
</docs>

<template>
  <yc-flex vertical gap="middle">
    <yc-flex vertical gap="small" style="width: 300px">
      <yc-progress :percent="50" />
      <yc-progress :percent="50" size="small" />
      <yc-progress :percent="50" :size="[300, 20]" />
    </yc-flex>
    <yc-flex align="center" wrap :gap="30">
      <yc-progress type="circle" :percent="50" />
      <yc-progress type="circle" :percent="50" size="small" />
      <yc-progress type="circle" :percent="50" :size="20" />
    </yc-flex>
    <yc-flex align="center" wrap :gap="30">
      <yc-progress type="dashboard" :percent="50" />
      <yc-progress type="dashboard" :percent="50" size="small" />
      <yc-progress type="dashboard" :percent="50" :size="20" />
    </yc-flex>
    <yc-flex align="center" wrap :gap="30">
      <yc-progress :steps="3" :percent="50" />
      <yc-progress :steps="3" :percent="50" size="small" />
      <yc-progress :steps="3" :percent="50" :size="20" />
      <yc-progress :steps="3" :percent="50" :size="[20, 30]" />
    </yc-flex>
  </yc-flex>
</template>
