# Customize close

## Description (en-US)

The close icon can be customized using `closeIcon`.

## Source

```vue
<script setup lang="ts">
import { CloseCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-flex gap="small" align="center" wrap>
    <sue-tag closable close-icon="关闭">
      Tag 1
    </sue-tag>
    <sue-tag closable>
      Tag 2
      <template #closeIcon>
        <CloseCircleOutlined />
      </template>
    </sue-tag>
  </sue-flex>
</template>
```
