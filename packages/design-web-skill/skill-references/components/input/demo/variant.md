# Variants

## Description (en-US)

Variants of Input, there are four variants: `outlined` `filled` `borderless` and `underlined`.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref()
</script>

<template>
  <yc-flex vertical :gap="12">
    <yc-input v-model:value="value" placeholder="Outlined" />
    <yc-input v-model:value="value" placeholder="Filled" variant="filled" />
    <yc-input v-model:value="value" placeholder="Borderless" variant="borderless" />
    <yc-input v-model:value="value" placeholder="Underlined" variant="underlined" />
    <yc-input-search v-model:value="value" placeholder="Filled" variant="filled" />
  </yc-flex>
</template>
```
