<script setup lang="ts">
import { useConfig } from '@w-sue/design-web-vue/config-provider/context'

const config = useConfig()
</script>

<template>
  <sue-form-item label="componentSize value">
    <sue-input :value="config.componentSize" />
  </sue-form-item>
  <sue-form-item label="componentDisabled value">
    <sue-input :value="String(config.componentDisabled)" :disabled="config.componentDisabled" />
  </sue-form-item>
</template>
