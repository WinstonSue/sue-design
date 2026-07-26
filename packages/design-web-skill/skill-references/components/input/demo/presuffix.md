# prefix and suffix

## Description (en-US)

Add a prefix or suffix icons inside input.

## Source

```vue
<script setup lang="ts">
import { InfoCircleOutlined, LockOutlined, UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <yc-input placeholder="Enter your username">
      <template #prefix>
        <UserOutlined style="color: rgba(0, 0, 0, 0.25);" />
      </template>
      <template #suffix>
        <yc-tooltip title="Extra information">
          <InfoCircleOutlined style="color: rgba(0, 0, 0, 0.45);" />
        </yc-tooltip>
      </template>
    </yc-input>
    <br>
    <br>
    <yc-input prefix="￥" suffix="RMB" />
    <br>
    <br>
    <yc-input prefix="￥" suffix="RMB" disabled />
    <br>
    <br>
    <yc-input-password placeholder="input password support suffix">
      <template #suffix>
        <LockOutlined />
      </template>
    </yc-input-password>
  </div>
</template>
```
