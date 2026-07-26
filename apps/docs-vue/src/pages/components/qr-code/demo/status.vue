<docs lang="zh-CN">
可以通过 `status` 的值控制二维码的状态，提供了 `active`、`expired`、`loading`、`scanned` 四个值。
</docs>

<docs lang="en-US">
The `status` can be controlled by the value status, four values ​​of `active`, `expired`, `loading`, `scanned` are provided.
</docs>

<script setup lang="ts">
const value = 'https://www.@sue/design-web-vue.com'
</script>

<template>
  <sue-flex gap="middle" wrap>
    <sue-qrcode :value="value" status="loading" />
    <sue-qrcode :value="value" status="expired" @refresh="() => console.log('refresh')" />
    <sue-qrcode :value="value" status="scanned" />
  </sue-flex>
</template>
