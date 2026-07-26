# Basic

## Description (en-US)

Simplest Usage. Badge will be hidden when `count` is `0`, but we can use `showZero` to show it.

## Source

```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space size="medium">
    <yc-badge :count="5">
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge :count="0" show-zero>
      <yc-avatar shape="square" size="large" />
    </yc-badge>
    <yc-badge>
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
      <yc-avatar shape="square" size="large" />
    </yc-badge>
  </yc-space>
</template>
```
