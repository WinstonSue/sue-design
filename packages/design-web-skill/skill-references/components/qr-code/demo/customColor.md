# Custom Color

## Description (en-US)

Custom Color.

## Source

```vue
<script setup lang="ts">
import { theme } from '@sue/design-web-vue'

const { useToken } = theme
const { token } = useToken()
</script>

<template>
  <yc-space>
    <yc-qrcode value="https://www.@sue/design-web-vue.com" :color="token.colorSuccessText" />
    <yc-qrcode value="https://www.@sue/design-web-vue.com" :color="token.colorInfoText" :bg-color="token.colorBgLayout" />
  </yc-space>
</template>
```
