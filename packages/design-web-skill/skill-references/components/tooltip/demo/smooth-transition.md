# Smooth Transition

## Description (en-US)

Configure Tooltip unique display through [ConfigProvider global configuration](#config-provider-tooltip-unique) to achieve smooth transition effects with only one Tooltip displayed at a time.

## Source

```vue
<script lang="ts" setup>
import SharedButton from './components/shared-button.vue'
</script>

<template>
  <yc-config-provider
    :tooltip="{
      unique: true,
    }"
  >
    <yc-flex vertical gap="small">
      <yc-flex gap="small" justify="center">
        <SharedButton />
        <SharedButton />
      </yc-flex>
      <yc-flex gap="small" justify="center">
        <SharedButton placement="bottom" />
        <SharedButton placement="bottom" />
      </yc-flex>
    </yc-flex>
  </yc-config-provider>
</template>
```
