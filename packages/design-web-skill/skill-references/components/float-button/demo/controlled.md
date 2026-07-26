# Controlled mode

## Description (en-US)

Set the component to controlled mode through `open`, which need to be used together with `trigger`.

## Source

```vue
<script setup lang="ts">
import { CommentOutlined, CustomerServiceOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const open = ref(true)
</script>

<template>
  <yc-switch v-model:checked="open" style="margin: 16px;" />
  <yc-float-button-group
    :open="open"
    trigger="click"
    style="inset-inline-end: 24px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <yc-float-button />
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </yc-float-button>
  </yc-float-button-group>
  <yc-float-button-group
    :open="open"
    shape="square"
    trigger="click"
    style="inset-inline-end: 88px;"
  >
    <template #icon>
      <CustomerServiceOutlined />
    </template>
    <yc-float-button />
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <CommentOutlined />
      </template>
    </yc-float-button>
  </yc-float-button-group>
</template>
```
