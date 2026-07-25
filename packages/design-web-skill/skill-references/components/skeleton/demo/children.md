# Contains sub component

## Description (en-US)

Skeleton contains sub component.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
function showSkeleton() {
  loading.value = true
  setTimeout(() => {
    loading.value = false
  }, 3000)
}
</script>

<template>
  <yc-space vertical style="width: 100%" :size="16">
    <yc-skeleton :loading="loading" active>
      <h4 style="margin-bottom: 16px">
        Antdv Next, a design language
      </h4>
      <p>
        We supply a series of design principles, practical patterns and high quality design
        resources (Sketch and Axure), to help people create their product prototypes beautifully
        and efficiently.
      </p>
    </yc-skeleton>
    <yc-button :disabled="loading" @click="showSkeleton">
      Show Skeleton
    </yc-button>
  </yc-space>
</template>
```
