# gap

## Description (en-US)

Set the `gap` between elements. The `small`, `middle`, and `large` presets map to the global `paddingXS`, `padding`, and `paddingLG` tokens. You can also customize the gap size.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

type SizeType = 'small' | 'medium' | 'large' | undefined

const gapSize = ref<SizeType | 'customize'>('small')

const customGapSize = ref<number>(0)
</script>

<template>
  <yc-flex gap="middle" vertical>
    <yc-radio-group v-model:value="gapSize">
      <yc-radio value="small">
        small
      </yc-radio>
      <yc-radio value="medium">
      medium
    </yc-radio>
      <yc-radio value="large">
        large
      </yc-radio>
      <yc-radio value="customize">
        customize
      </yc-radio>
    </yc-radio-group>
    <template v-if="gapSize === 'customize'">
      <yc-slider v-model:value="customGapSize" />
    </template>
    <yc-flex :gap="gapSize !== 'customize' ? gapSize : customGapSize">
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
    </yc-flex>
  </yc-flex>
</template>
```
