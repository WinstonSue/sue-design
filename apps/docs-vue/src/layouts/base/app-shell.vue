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
  <yc-style-provider layer>
    <yc-config-provider
      :locale="locale"
      :direction="direction"
      :theme="theme"
    >
      <yc-app>
        <slot />
      </yc-app>
    </yc-config-provider>
  </yc-style-provider>
</template>
