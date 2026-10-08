# Custom preview render

## Description (en-US)

You can customize the preview content.

## Source

```vue
<script setup lang="ts">
import { h } from 'vue'

const imageRender = h('video', {
  muted: true,
  width: '100%',
  controls: true,
  src: '/demo/placeholder.svg',
})
</script>

<template>
  <sue-image :width="200" alt="slot image" src="/demo/placeholder.svg" :preview="{ actionsRender: () => null }">
    <template #imageRender>
      <video
        muted
        width="100%"
        controls
        src="/demo/placeholder.svg"
      />
    </template>
  </sue-image>
  <br>
  <sue-image
    :width="200"
    alt="preview image"
    src="/demo/placeholder.svg"
    :preview="{
      imageRender: () => imageRender,
      actionsRender: () => null,
    }"
  />
</template>
```
