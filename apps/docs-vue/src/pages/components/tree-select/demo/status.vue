<docs lang="zh-CN">
使用 `status` 为 TreeSelect 添加状态，可选 `error` 或者 `warning`。
</docs>

<docs lang="en-US">
Add status to TreeSelect with `status`, which could be `error` or `warning`.
</docs>

<template>
  <yc-space direction="vertical" style="width: 100%">
    <yc-tree-select status="error" style="width: 100%" placeholder="Error" />
    <yc-tree-select status="warning" style="width: 100%" multiple placeholder="Warning multiple" />
  </yc-space>
</template>
