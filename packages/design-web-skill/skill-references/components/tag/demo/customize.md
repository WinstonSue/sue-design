# Customize close

## Description (en-US)

The close icon can be customized using `closeIcon`.

## Source

```vue
<script setup lang="ts">
import { CloseCircleOutlined } from '@ylib/design-web'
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
