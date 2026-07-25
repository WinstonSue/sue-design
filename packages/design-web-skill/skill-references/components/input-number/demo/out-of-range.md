# Out of range

## Description (en-US)

Show warning style when `value` is out of range by control.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const value = ref<string | number | null>('99')

function reset() {
  value.value = 99
}
</script>

<template>
  <yc-space>
    <yc-input-number v-model:value="value" :min="1" :max="10" />
    <yc-button type="primary" @click="reset">
      Reset
    </yc-button>
  </yc-space>
</template>
```
