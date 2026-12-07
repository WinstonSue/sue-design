<docs lang="zh-CN">
向上展开建议。
</docs>

<docs lang="en-US">
Change the suggestions placement.
</docs>

<script setup lang="ts">
import type { MentionsProps } from '@w-sue/design-web-vue'

const options: MentionsProps['options'] = [
  {
    value: 'afc163',
    label: 'afc163',
  },
  {
    value: 'zombieJ',
    label: 'zombieJ',
  },
  {
    value: 'yesmeck',
    label: 'yesmeck',
  },
]
</script>

<template>
  <sue-mentions style="width: 100%" placement="top" :options="options" />
</template>
