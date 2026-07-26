# Space Size

## Description (en-US)

Customize space size.

## Source

```vue
<script setup lang="ts">
import type { SizeType } from '@sue/design-web-vue'
import { ref } from 'vue'

const size = ref<SizeType | 'customize'>('small')
const customizeSize = ref(0)
</script>

<template>
  <yc-radio-group v-model:value="size">
    <yc-radio value="small">
      Small
    </yc-radio>
    <yc-radio value="medium">
      Middle
    </yc-radio>
    <yc-radio value="large">
      Large
    </yc-radio>
    <yc-radio value="customize">
      Customize
    </yc-radio>
  </yc-radio-group>

  <br>
  <br>

  <template v-if="size === 'customize'">
    <yc-slider v-model:value="customizeSize" />
    <br>
  </template>

  <yc-space :size="size === 'customize' ? customizeSize : size">
    <yc-button type="primary">
      Primary
    </yc-button>
    <yc-button>Default</yc-button>
    <yc-button type="dashed">
      Dashed
    </yc-button>
    <yc-button type="link">
      Link
    </yc-button>
  </yc-space>
</template>
```
