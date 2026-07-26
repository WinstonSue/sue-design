<script setup lang="ts">
import { useConfig } from '@sue/design-web-vue/config-provider/context'

const config = useConfig()
</script>

<template>
  <yc-form-item label="componentSize value">
    <yc-input :value="config.componentSize" />
  </yc-form-item>
  <yc-form-item label="componentDisabled value">
    <yc-input :value="String(config.componentDisabled)" :disabled="config.componentDisabled" />
  </yc-form-item>
</template>
