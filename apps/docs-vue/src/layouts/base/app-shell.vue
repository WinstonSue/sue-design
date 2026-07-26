<script setup lang="ts">
import type { ConfigProviderProps } from '@sue/design-web-vue'

interface Props {
  direction: ConfigProviderProps['direction']
  locale: ConfigProviderProps['locale']
  theme: ConfigProviderProps['theme']
}

defineProps<Props>()
</script>

<template>
  <sue-style-provider layer>
    <sue-config-provider
      :locale="locale"
      :direction="direction"
      :theme="theme"
    >
      <sue-app>
        <slot />
      </sue-app>
    </sue-config-provider>
  </sue-style-provider>
</template>
