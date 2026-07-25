# Custom Color

## Description (en-US)

Custom Color.

## Source

```vue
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
```
