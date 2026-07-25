# Grid card

## Description (en-US)

Grid style card content.

## Source

```vue
<script setup lang="ts">
import type { CSSProperties } from 'vue'

const gridStyle: CSSProperties = {
  width: '25%',
  textAlign: 'center',
}
</script>

<template>
  <yc-card title="Card Title">
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :hoverable="false" :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
    <yc-card-grid :style="gridStyle">
      Content
    </yc-card-grid>
  </yc-card>
</template>
```
