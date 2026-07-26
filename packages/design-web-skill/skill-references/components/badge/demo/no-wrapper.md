# Standalone

## Description (en-US)

Used in standalone when children is empty.

## Source

```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const show = ref(true)
</script>

<template>
  <yc-space>
    <yc-switch v-model:checked="show" />
    <yc-badge :count="show ? 11 : 0" show-zero color="#faad14" />
    <yc-badge :count="show ? 25 : 0" />
    <yc-badge :count="show ? 1 : 0">
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
    </yc-badge>
    <yc-badge
      class="site-badge-count-109"
      :count="show ? 109 : 0"
      :style="{ backgroundColor: '#52c41a' }"
    />
  </yc-space>
</template>
```
