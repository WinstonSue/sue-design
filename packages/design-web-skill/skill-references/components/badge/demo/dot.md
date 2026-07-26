# Red badge

## Description (en-US)

This will simply display a red badge, without a specific count. If count equals 0, it won't display the dot.

## Source

```vue
<script setup lang="ts">
import { NotificationOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space>
    <yc-badge dot>
      <NotificationOutlined style="font-size: 16px" />
    </yc-badge>
    <yc-badge dot>
      <a href="#">Link something</a>
    </yc-badge>
  </yc-space>
</template>
```
