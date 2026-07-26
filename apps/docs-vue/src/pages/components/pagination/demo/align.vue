<docs lang="zh-CN">
通过 `align` 设置分页对齐方式。
</docs>

<docs lang="en-US">
Set pagination alignment with `align`.
</docs>

<template>
  <yc-space direction="vertical" size="medium" style="width: 100%">
    <yc-pagination align="start" :default-current="1" :total="50" />
    <yc-pagination align="center" :default-current="1" :total="50" />
    <yc-pagination align="end" :default-current="1" :total="50" />
  </yc-space>
</template>
