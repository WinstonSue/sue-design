<script setup lang="ts">
withDefaults(defineProps<{
  placement?: 'top' | 'bottom'
}>(), {
  placement: 'top',
})
</script>

<template>
  <yc-tooltip title="Hello, Antdv Next!" :placement="placement">
    <yc-button type="primary">
      Button
    </yc-button>
  </yc-tooltip>
</template>
