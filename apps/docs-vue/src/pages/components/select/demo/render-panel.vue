<script setup lang="ts">
import { Select } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const open = ref(true)

const InternalSelect = (Select as any)._InternalPanelDoNotUseOrYouWillBeFired

const options = [
  { label: 'Jack', value: 'jack' },
  { label: 'Lucy', value: 'lucy' },
  { label: 'Disabled', value: 'disabled' },
  { label: 'Bamboo', value: 'bamboo' },
]
</script>

<template>
  <sue-flex vertical gap="small" align="start">
    <sue-switch v-model:checked="open" />
    <InternalSelect value="lucy" style="width: 120px" :open="open" :options="options" :virtual="false" />
  </sue-flex>
</template>
