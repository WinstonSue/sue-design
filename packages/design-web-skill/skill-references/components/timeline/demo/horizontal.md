# Horizontal

## Description (en-US)

Horizontal layout.

## Source

```vue
<script setup lang="ts">
const items = [
  {
    content: 'Init',
  },
  {
    content: 'Start',
  },
  {
    content: 'Pending',
  },
  {
    content: 'Complete',
  },
]
</script>

<template>
  <yc-flex vertical>
    <yc-timeline mode="start" orientation="horizontal" :items="items" />
    <yc-divider />
    <yc-timeline mode="right" orientation="horizontal" :items="items" />
    <yc-divider />
    <yc-timeline mode="alternate" orientation="horizontal" :items="items" />
  </yc-flex>
</template>
```
