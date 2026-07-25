# Focus

## Description (en-US)

Focus with additional option.

## Source

```vue
<script setup lang="ts">
import { ref, useTemplateRef } from 'vue'

const value = ref(999)
const inputRef = useTemplateRef('input')
function handleFocus(options: unknown) {
  inputRef.value?.focus(options)
}
</script>

<template>
  <yc-space vertical style="width: 100%;">
    <yc-space wrap>
      <yc-button @click="() => handleFocus({ cursor: 'start' })">
        Focus at first
      </yc-button>
      <yc-button @click="() => handleFocus({ cursor: 'end' })">
        Focus at last
      </yc-button>
      <yc-button @click="() => handleFocus({ cursor: 'all' })">
        Focus to select all
      </yc-button>
      <yc-button @click="() => handleFocus({ preventScroll: true })">
        Focus prevent scroll
      </yc-button>
    </yc-space>
    <yc-input-number ref="input" v-model:value="value" style="width: 100%;" />
  </yc-space>
</template>
```
