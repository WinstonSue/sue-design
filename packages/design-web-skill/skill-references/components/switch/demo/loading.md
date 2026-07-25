# Loading

## Description (en-US)

Mark a pending state of switch.

## Source

```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const checked1 = shallowRef(true)
const checked2 = shallowRef(false)
</script>

<template>
  <yc-switch v-model:checked="checked1" loading />
  <br>
  <yc-switch v-model:checked="checked2" size="small" loading />
</template>
```
