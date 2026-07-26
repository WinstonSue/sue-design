# Position

## Description (en-US)

There are 4 position options available.

## Source

```vue
<script setup lang="ts">
import type { CarouselProps } from '@sue/design-web-vue'
import { ref } from 'vue'

type DotPlacement = CarouselProps['dotPlacement']

const dotPlacement = ref<DotPlacement>('top')
</script>

<template>
  <yc-radio-group v-model:value="dotPlacement" style="margin-bottom: 8px">
    <yc-radio-button value="top">
      Top
    </yc-radio-button>
    <yc-radio-button value="bottom">
      Bottom
    </yc-radio-button>
    <yc-radio-button value="start">
      Start
    </yc-radio-button>
    <yc-radio-button value="end">
      End
    </yc-radio-button>
  </yc-radio-group>
  <yc-carousel :dot-placement="dotPlacement">
    <div>
      <h3 class="custom-carousel-item">
        1
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        2
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        3
      </h3>
    </div>
    <div>
      <h3 class="custom-carousel-item">
        4
      </h3>
    </div>
  </yc-carousel>
</template>
```
