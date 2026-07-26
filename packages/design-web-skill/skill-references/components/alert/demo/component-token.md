# Component Token

## Description (en-US)

Custom component token.

## Source

```vue
<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const icon = () => h(SmileOutlined)
</script>

<template>
  <yc-config-provider
    :theme="{
      components: {
        Alert: {
          withDescriptionIconSize: 32,
          withDescriptionPadding: 16,
        },
      },
    }"
  >
    <yc-alert
      :icon="icon"
      title="Success Tips"
      description="Detailed description and advice about successful copywriting."
      type="success"
      show-icon
    />
  </yc-config-provider>
</template>
```
