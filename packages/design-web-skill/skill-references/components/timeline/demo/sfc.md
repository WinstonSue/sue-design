# SFC Mode

## Description (en-US)

support sfc mode

## Source

```vue
<script setup lang="ts">
import { ClockCircleFilled } from '@sue/design-web-vue'
</script>

<template>
  <div>
    <yc-timeline>
      <yc-timeline-item>
        测试
      </yc-timeline-item>
      <yc-timeline-item color="red">
        <div class="c-primary">
          测试
        </div>
        <template #icon>
          <ClockCircleFilled />
        </template>
      </yc-timeline-item>
    </yc-timeline>
  </div>
</template>
```
