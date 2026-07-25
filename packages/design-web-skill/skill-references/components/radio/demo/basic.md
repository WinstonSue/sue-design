# Basic

## Description (en-US)

The simplest use.

## Source

```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const val = shallowRef()
</script>

<template>
  <yc-radio v-model:checked="val">
    Radio
  </yc-radio>
</template>
```
