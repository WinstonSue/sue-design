# Placement

## Description (en-US)

You can manually specify the position of the popup via `placement`.

## Source

```vue
<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

type PlacementType = DatePickerProps['placement']

const placement = shallowRef<PlacementType>('topLeft')
</script>

<template>
  <yc-space vertical :size="12">
    <yc-radio-group v-model:value="placement">
      <yc-radio-button value="topLeft">
        topLeft
      </yc-radio-button>
      <yc-radio-button value="topRight">
        topRight
      </yc-radio-button>
      <yc-radio-button value="bottomLeft">
        bottomLeft
      </yc-radio-button>
      <yc-radio-button value="bottomRight">
        bottomRight
      </yc-radio-button>
    </yc-radio-group>
    <yc-date-picker :placement="placement" />
    <yc-range-picker :placement="placement" />
  </yc-space>
</template>
```
