# Prefix / Suffix

## Description (en-US)

Add a prefix or suffix inside input.

## Source

```vue
<script setup lang="ts">
import { UserOutlined } from '@ylib/design-web'
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-input-number prefix="￥" style="width: 100%;" />

    <yc-space-compact block>
      <yc-space-addon>
        <UserOutlined />
      </yc-space-addon>
      <yc-input-number prefix="￥" style="width: 100%;" />
    </yc-space-compact>

    <yc-input-number prefix="￥" disabled style="width: 100%;" />

    <yc-input-number suffix="RMB" style="width: 100%;" />
  </yc-flex>
</template>
```
