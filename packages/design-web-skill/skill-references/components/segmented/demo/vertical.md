# Vertical Direction

## Description (en-US)

Make it vertical.

## Source

```vue
<script setup lang="ts">
import { AppstoreOutlined, BarsOutlined } from '@sue/design-web-vue'

const iconObj: Record<string, any> = {
  List: BarsOutlined,
  Kanban: AppstoreOutlined,
}
</script>

<template>
  <yc-segmented
    orientation="vertical"
    :options="[
      { value: 'List' },
      { value: 'Kanban' },
    ]"
  >
    <template #iconRender="{ value }">
      <component :is="iconObj[value]" v-if="iconObj[value]" />
    </template>
  </yc-segmented>
</template>
```
