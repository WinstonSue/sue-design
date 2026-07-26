# other status

## Description (en-US)

The `status` can be controlled by the value status, four values ​​of `active`, `expired`, `loading`, `scanned` are provided.

## Source

```vue
<script setup lang="ts">
const value = 'https://www.@sue/design-web-vue.com'
</script>

<template>
  <yc-flex gap="middle" wrap>
    <yc-qrcode :value="value" status="loading" />
    <yc-qrcode :value="value" status="expired" @refresh="() => console.log('refresh')" />
    <yc-qrcode :value="value" status="scanned" />
  </yc-flex>
</template>
```
