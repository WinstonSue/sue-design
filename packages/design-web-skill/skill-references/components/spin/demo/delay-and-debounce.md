# Delay

## Description (en-US)

Specifies a delay for loading state. If `spinning` ends during delay, loading status won't appear.

## Source

```vue
<script setup lang="ts">
import { ref } from 'vue'

const loading = ref(false)
</script>

<template>
  <yc-flex gap="middle" vertical>
    <yc-spin :spinning="loading" :delay="500">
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
