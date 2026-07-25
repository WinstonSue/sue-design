# Addon

## Description (en-US)

Render addon contents to time picker panel's bottom.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const open = ref(false)

function handleOpenChange(val: boolean) {
  open.value = val
}

function handleClose() {
  open.value = false
}
</script>

<template>
  <yc-time-picker
    :open="open"
    @open-change="handleOpenChange"
  >
    <template #renderExtraFooter>
      <yc-button size="small" type="primary" @click="handleClose">
        OK
      </yc-button>
    </template>
  </yc-time-picker>
</template>
```
