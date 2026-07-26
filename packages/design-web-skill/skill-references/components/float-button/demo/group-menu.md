# Menu mode

## Description (en-US)

Open menu mode with `trigger`, which could be `hover` or `click`.

## Source

```vue
<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-float-button-group
    trigger="click"
    type="primary"
    shape="square"
    style="inset-inline-end: 24px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </yc-float-button>
  </yc-float-button-group>

  <yc-float-button-group
    trigger="hover"
    type="primary"
    style="inset-inline-end: 94px"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </yc-float-button>
  </yc-float-button-group>
</template>

<style scoped>

</style>
```
