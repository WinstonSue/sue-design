<script setup lang="ts">
import type { ConfigProviderProps } from '@w-sue/design-web-vue'
import DocsSurface from './docs-surface.vue'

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
      <DocsSurface>
        <slot />
      </DocsSurface>
    </sue-config-provider>
  </sue-style-provider>
</template>
