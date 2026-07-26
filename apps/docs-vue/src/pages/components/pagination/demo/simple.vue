<docs lang="zh-CN">
简单的翻页。
</docs>

<docs lang="en-US">
Simple mode.
</docs>

<template>
  <sue-space direction="vertical" size="medium" style="width: 100%">
    <sue-pagination simple :default-current="2" :total="50" />
    <sue-pagination :simple="{ readOnly: true }" :default-current="2" :total="50" />
    <sue-pagination simple :default-current="2" :total="50" disabled />
  </sue-space>
</template>
