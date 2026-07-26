<docs lang="zh-CN">
通过设置 `color` 自定义二维码颜色，通过设置 `bgColor` 自定义背景颜色。
</docs>

<docs lang="en-US">
Custom Color.
</docs>

<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const { useToken } = theme
const { token } = useToken()
</script>

<template>
  <sue-space>
    <sue-qrcode value="https://www.@sue/design-web-vue.com" :color="token.colorSuccessText" />
    <sue-qrcode value="https://www.@sue/design-web-vue.com" :color="token.colorInfoText" :bg-color="token.colorBgLayout" />
  </sue-space>
</template>
