<docs lang="zh-CN">
使用 `status` 为 Cascader 添加状态，可选 `error` 或者 `warning`。
</docs>

<docs lang="en-US">
Add status to Cascader with `status`, which could be `error` or `warning`.
</docs>

<template>
  <yc-space vertical>
    <yc-cascader status="error" placeholder="Error" />
    <yc-cascader status="warning" multiple placeholder="Warning multiple" />
  </yc-space>
</template>
