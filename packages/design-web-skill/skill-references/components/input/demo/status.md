# Status

## Description (en-US)

Add status to Input with `status`, which could be `error` or `warning`.

## Source

```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@ylib/design-web'
</script>

<template>
  <yc-space direction="vertical" style="width: 100%;">
    <yc-input status="error" placeholder="Error" />
    <yc-input status="warning" placeholder="Warning" />
    <yc-input status="error" placeholder="Error with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </yc-input>
    <yc-input status="warning" placeholder="Warning with prefix">
      <template #prefix>
        <ClockCircleOutlined />
      </template>
    </yc-input>
  </yc-space>
</template>
```
