<docs lang="zh-CN">
Component Token Debug.
</docs>

<docs lang="en-US">
Component Token Debug.
</docs>

<script setup lang="ts">
import type { MentionsProps } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const value = ref('@')

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
]
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Mentions: {
          dropdownHeight: 500,
          controlItemWidth: 300,
          zIndexPopup: 1000,
        },
      },
    }"
  >
    <sue-mentions v-model:value="value" style="width: 100%" :options="options" />
  </sue-config-provider>
</template>
