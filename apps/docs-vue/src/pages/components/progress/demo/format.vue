<docs lang="zh-CN">
`format` 属性指定格式。
</docs>

<docs lang="en-US">
You can set a custom text by setting the `format` prop.
</docs>

<template>
  <yc-flex gap="small" wrap>
    <yc-progress type="circle" :percent="75" :format="percent => `${percent} Days`" />
    <yc-progress type="circle" :percent="100" :format="() => 'Done'" />
  </yc-flex>
</template>
