<docs lang="zh-CN">
通过设置 `color` 自定义二维码颜色，通过设置 `bgColor` 自定义背景颜色。
</docs>

<docs lang="en-US">
Custom Color.
</docs>

<script setup lang="ts">
import { theme } from '@ylib/design-web'

const { useToken } = theme
const { token } = useToken()
</script>

<template>
  <yc-space>
    <yc-qrcode value="https://www.@ylib/design-web.com" :color="token.colorSuccessText" />
    <yc-qrcode value="https://www.@ylib/design-web.com" :color="token.colorInfoText" :bg-color="token.colorBgLayout" />
  </yc-space>
</template>
