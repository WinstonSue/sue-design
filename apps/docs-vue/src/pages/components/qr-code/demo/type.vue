<docs lang="zh-CN">
通过设置 `type` 自定义渲染结果，提供 `canvas` 和 `svg` 两个选项。
</docs>

<docs lang="en-US">
Customize the rendering results by `type`, provide options `canvas` and `svg`.
</docs>

<template>
  <sue-space>
    <sue-qrcode type="canvas" value="https://www.@sue/design-web-vue.com" />
    <sue-qrcode type="svg" value="https://www.@sue/design-web-vue.com" />
  </sue-space>
</template>
