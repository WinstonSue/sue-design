<script setup lang="ts">
import { notification } from '@ylib/design-web'

const InternalPanel = notification._InternalPanelDoNotUseOrYouWillBeFired
</script>

<template>
  <InternalPanel
    title="Hello World!"
    description="Hello World?"
    type="success"
  >
    <template #actions>
      <yc-button type="primary" size="small">
        My Button
      </yc-button>
    </template>
  </InternalPanel>
</template>
