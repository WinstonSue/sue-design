# Basic usage

## Description (en-US)

Basic usage example.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <yc-input v-model:value="value" placeholder="Basic usage" />
</template>
```
