# controlled mode

## Description (en-US)

Set the component to controlled mode. Will lock the display color if controlled by `onChangeComplete`.

## Source

```vue
<script setup lang="ts">
import type { Color, ColorValueType } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const color = shallowRef<ColorValueType>('#1677ff')

function handleChangeComplete(value: Color) {
  color.value = value
}
</script>

<template>
  <yc-space>
    <yc-color-picker v-model:value="color" />
    <yc-color-picker :value="color" @change-complete="handleChangeComplete" />
  </yc-space>
</template>
```
