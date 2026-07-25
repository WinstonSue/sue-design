# Type

## Description (en-US)

Change the type of the FloatButton with the `type` property.

## Source

```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@ylib/design-web'
</script>

<template>
  <yc-float-button type="primary" style="inset-inline-end: 24px;">
    <template #icon>
      <QuestionCircleOutlined />
    </template>
  </yc-float-button>
  <yc-float-button type="default" style="inset-inline-end: 94px;">
    <template #icon>
      <QuestionCircleOutlined />
    </template>
  </yc-float-button>
</template>
```
