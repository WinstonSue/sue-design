# Preview from one image

## Description (en-US)

Preview a collection from one image.

## Source

```vue
<script setup lang="ts">
const items = [
  '/demo/photo-1.svg',
  '/demo/photo-1.svg',
  '/demo/photo-1.svg',
]
</script>

<template>
  <sue-image-preview-group :items="items">
    <sue-image alt="webp image" :width="200" src="/demo/photo-1.svg" />
  </sue-image-preview-group>
</template>
```
