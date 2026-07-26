<script setup lang="ts">
import { notification } from '@sue/design-web-vue'

const InternalPanel = notification._InternalPanelDoNotUseOrYouWillBeFired
</script>

<template>
  <InternalPanel
    title="Hello World!"
    description="Hello World?"
    type="success"
  >
    <template #actions>
      <sue-button type="primary" size="small">
        My Button
      </sue-button>
    </template>
  </InternalPanel>
</template>
