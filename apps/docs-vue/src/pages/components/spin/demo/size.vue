<docs lang="zh-CN">
小的用于文本加载，默认用于卡片容器级加载，大的用于**页面级**加载。
</docs>

<docs lang="en-US">
A small `Spin` is used for loading text, medium sized `Spin` for loading a card-level block, and large `Spin` used for loading a **page**.
</docs>

<template>
  <sue-flex align="center" gap="middle">
    <sue-spin size="small" />
    <sue-spin />
    <sue-spin size="large" />
  </sue-flex>
</template>
