# Custom spinning indicator

## Description (en-US)

Use custom loading indicator.

## Source

```vue
<script setup lang="ts">
import { LoadingOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex align="center" gap="middle">
    <sue-spin size="small">
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </sue-spin>
    <sue-spin>
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </sue-spin>
    <sue-spin size="large">
      <template #indicator>
        <LoadingOutlined spin />
      </template>
    </sue-spin>
    <sue-spin>
      <template #indicator>
        <LoadingOutlined spin style="font-size: 48px" />
      </template>
    </sue-spin>
  </sue-flex>
</template>
```
