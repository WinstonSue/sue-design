<script setup lang="ts">
import { theme } from '@w-sue/design-web-vue'
import { computed } from 'vue'
import { docsThemeStyle } from '../../../../docs-shared/theme'

const { token } = theme.useToken()
const style = computed(() => docsThemeStyle(token.value))
</script>

<template>
  <sue-app class="docs-site" :style="style">
    <slot />
  </sue-app>
</template>
