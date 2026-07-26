# Customize icon

## Description (en-US)

Set `icon` props to customize the icon.

## Source

```vue
<script setup lang="ts">
import { QuestionCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
  >
    <template #icon>
      <QuestionCircleOutlined style="color: red" />
    </template>
    <yc-button danger>
      Delete
    </yc-button>
  </yc-popconfirm>
</template>
```
