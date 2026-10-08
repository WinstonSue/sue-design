# Controlled Preview

## Description (en-US)

You can make preview controlled.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)
const scaleStep = ref(0.5)
</script>

<template>
  <div>
    scaleStep: {{ scaleStep }}
    <sue-input-number v-model:value="scaleStep" min="0.1" max="5" step="0.1" />
  </div>
  <br>
  <sue-button type="primary" @click="open = true">
    show image preview
  </sue-button>
  <sue-image
    alt="basic image"
    :width="200"
    style="display: none;"
    src="/demo/placeholder.svg"
    :preview="{
      open,
      scaleStep,
      src: '/demo/placeholder.svg',
      onOpenChange(val: boolean) {
        open = val
      },
    }"
  />
</template>
```
