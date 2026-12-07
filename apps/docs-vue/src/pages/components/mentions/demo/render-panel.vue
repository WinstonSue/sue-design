<script setup lang="ts">
import { Mentions } from '@w-sue/design-web-vue'

const InternalMentions = Mentions._InternalPanelDoNotUseOrYouWillBeFired

const options = [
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
  <InternalMentions value="@" :options="options" style="width: 100%;" />
</template>
