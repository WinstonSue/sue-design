<script setup lang="ts">
import { message } from '@ylib/design-web'

const InternalPanel = message._InternalPanelDoNotUseOrYouWillBeFired
</script>

<template>
  <InternalPanel content="Hello World!" type="error" />
</template>
