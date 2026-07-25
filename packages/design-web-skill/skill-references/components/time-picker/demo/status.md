# Status

## Description (en-US)

Add status to TimePicker with `status`, which could be `error` or `warning`.

## Source

```vue
<script setup lang="ts">
</script>

<template>
  <yc-space vertical>
    <yc-time-picker status="error" />
    <yc-time-picker status="warning" />
    <yc-time-range-picker status="error" />
    <yc-time-range-picker status="warning" />
  </yc-space>
</template>
```
