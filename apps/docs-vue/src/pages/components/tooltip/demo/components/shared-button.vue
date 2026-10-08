<script setup lang="ts">
withDefaults(defineProps<{
  placement?: 'top' | 'bottom'
}>(), {
  placement: 'top',
})
</script>

<template>
  <sue-tooltip title="Hello, Sue Design!" :placement="placement">
    <sue-button type="primary">
      Button
    </sue-button>
  </sue-tooltip>
</template>
