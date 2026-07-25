# Embedded mode

## Description (en-US)

Embedding content into `Spin` will set it into loading state.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <yc-flex gap="middle" vertical>
    <yc-spin :spinning="loading">
      <yc-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </yc-spin>
    <yc-flex align="center" gap="small">
      <span>Loading state:</span>
      <yc-switch v-model:checked="loading" />
    </yc-flex>
  </yc-flex>
</template>
```
