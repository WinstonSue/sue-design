<script setup lang="ts">
import { Drawer } from '@w-sue/design-web-vue'

const InternalDrawer = (Drawer as any)._InternalPanelDoNotUseOrYouWillBeFired
</script>

<template>
  <div style="padding: 32px;background: #e6e6e6">
    <InternalDrawer title="Hello Title" style="height: 300px">
      Hello Content
    </InternalDrawer>
  </div>
</template>
