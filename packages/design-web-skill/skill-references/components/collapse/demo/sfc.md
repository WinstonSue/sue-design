# SFC Mode

## Description (en-US)

Support SFC mode with `yc-collapse-panel`.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const activeKeys = ref(['1'])
</script>

<template>
  <yc-collapse v-model:active-key="activeKeys">
    <yc-collapse-panel key="1" header="This is panel header 1">
      <p>
        A dog is a type of domesticated animal. Known for its loyalty and faithfulness.
      </p>
    </yc-collapse-panel>
    <yc-collapse-panel key="2">
      <template #header>
        <span>This is panel header 2</span>
      </template>
      <template #extra>
        <yc-tag color="blue">
          Extra
        </yc-tag>
      </template>
      <p>
        It can be found as a welcome guest in many households across the world.
      </p>
    </yc-collapse-panel>
  </yc-collapse>
</template>
```
