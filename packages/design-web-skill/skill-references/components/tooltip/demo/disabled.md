# Disabled

## Description (en-US)

The Tooltip can be disabled by setting `:title="null"` or `title=""`.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const disabled = ref(true)

function toggleDisabled() {
  disabled.value = !disabled.value
}
</script>

<template>
  <yc-tooltip :title="disabled ? null : 'prompt text'">
    <yc-button @click="toggleDisabled">
      {{ disabled ? 'Enable' : 'Disable' }}
    </yc-button>
  </yc-tooltip>
</template>
```
