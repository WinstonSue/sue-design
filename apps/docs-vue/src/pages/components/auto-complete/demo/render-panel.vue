<docs lang="zh-CN">
调试用组件，请勿直接使用。
</docs>

<docs lang="en-US">
Debug usage. Do not use in your production.
</docs>

<script setup lang="ts">
import { AutoComplete } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const InternalAutoComplete = AutoComplete._InternalPanelDoNotUseOrYouWillBeFired

const open = ref(false)

const options = [
  { label: 'Jack', value: 'jack' },
  { label: 'Lucy', value: 'lucy' },
  { label: 'Disabled', value: 'disabled' },
  { label: 'Bamboo', value: 'bamboo' },
]
</script>

<template>
  <sue-flex vertical align="start" gap="small">
    <sue-switch v-model:checked="open" />
    <InternalAutoComplete
      default-value="lucy"
      style="width: 120px"
      :open="open"
      :options="options"
    />
  </sue-flex>
</template>
