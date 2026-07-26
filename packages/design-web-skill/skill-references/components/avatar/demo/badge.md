# With Badge

## Description (en-US)

Usually used for reminders and notifications.

## Source

```vue
<script setup lang="ts">
import { UserOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space :size="24">
    <sue-badge :count="1">
      <sue-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-badge>
    <sue-badge dot>
      <sue-avatar shape="square">
        <template #icon>
          <UserOutlined />
        </template>
      </sue-avatar>
    </sue-badge>
  </sue-space>
</template>
```
