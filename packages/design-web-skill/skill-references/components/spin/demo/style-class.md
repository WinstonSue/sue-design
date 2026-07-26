# Custom semantic dom styling

## Description (en-US)

## Source

```vue
<script setup lang="ts">
import type { SpinProps } from '@sue/design-web-vue'

const classes: SpinProps['classes'] = {
  root: 'demo-spin-root',
}

const stylesObject: SpinProps['styles'] = {
  indicator: {
    color: '#00d4ff',
  },
}

const stylesFn: SpinProps['styles'] = (info) => {
  if (info?.props?.size === 'small') {
    return {
      indicator: {
        color: '#722ed1',
      },
    }
  }
  return {}
}

const sharedProps: SpinProps = {
  spinning: true,
  percent: 0,
  classes,
}
</script>

<template>
  <yc-flex align="center" gap="middle">
    <yc-spin v-bind="sharedProps" :styles="stylesObject" />
    <yc-spin v-bind="sharedProps" :styles="stylesFn" size="small" />
  </yc-flex>
</template>

<style>
.demo-spin-root {
  padding: 8px;
}
</style>
```
