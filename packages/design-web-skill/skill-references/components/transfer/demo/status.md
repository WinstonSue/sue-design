# Status

## Description (en-US)

Add status to Transfer with `status`, which could be `error` or `warning`.

## Source

```vue
<script setup lang="ts">
const emptyData: any[] = []
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-transfer :data-source="emptyData" status="error" />
    <yc-transfer :data-source="emptyData" status="warning" show-search />
  </yc-flex>
</template>
```
