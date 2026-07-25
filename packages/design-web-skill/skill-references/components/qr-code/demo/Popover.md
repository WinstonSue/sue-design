# Advanced Usage

## Description (en-US)

With Popover.

## Source

```vue
<script setup lang="ts">
defineOptions({ name: 'Popover' })
</script>

<template>
  <yc-popover>
    <template #content>
      <yc-qrcode value="https://ant.design" :bordered="false" />
    </template>
    <yc-button type="primary">
      Hover me
    </yc-button>
  </yc-popover>
</template>
```
