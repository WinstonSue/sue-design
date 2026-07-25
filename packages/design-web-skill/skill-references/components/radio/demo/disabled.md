# disabled

## Description (en-US)

Radio unavailable.

## Source

```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const disabled = shallowRef(true)
function toggleDisabled() {
  disabled.value = !disabled.value
}
</script>

<template>
  <yc-space direction="vertical">
    <yc-space>
      <yc-radio :checked="false" :disabled="disabled">
        Disabled
      </yc-radio>
      <yc-radio :checked="true" :disabled="disabled">
        Disabled
      </yc-radio>
    </yc-space>
    <yc-button type="primary" @click="toggleDisabled">
      Toggle disabled
    </yc-button>
  </yc-space>
</template>
```
