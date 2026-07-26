# Customize close

## Description (en-US)

The close icon can be customized using `closeIcon`.

## Source

```vue
<script setup lang="ts">
import { CloseCircleOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-flex gap="small" align="center" wrap>
    <yc-tag closable close-icon="关闭">
      Tag 1
    </yc-tag>
    <yc-tag closable>
      Tag 2
      <template #closeIcon>
        <CloseCircleOutlined />
      </template>
    </yc-tag>
  </yc-flex>
</template>
```
