# Title

## Description (en-US)

The badge will display `title` when hovered over, instead of `count`.

## Source

```vue
<script setup lang="ts">
</script>

<template>
  <yc-space size="large">
    <yc-badge :count="5" title="Custom hover text">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge :count="-5" title="Negative">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
  </yc-space>
</template>
```
