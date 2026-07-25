# Shape

## Description (en-US)

Change the shape of the FloatButton with the `shape` property.

## Source

```vue
<script setup lang="ts">
import { CustomerServiceOutlined } from '@ylib/design-web'
</script>

<template>
  <yc-float-button shape="circle" type="primary" style="inset-inline-end: 94px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </yc-float-button>
  <yc-float-button shape="square" type="primary" style="inset-inline-end: 24px">
    <template #icon>
      <CustomerServiceOutlined />
    </template>
  </yc-float-button>
</template>
```
