<script setup lang="ts">
import { ChevronsLeftRight, CodeXml } from '@lucide/vue'

defineProps<{
  expanded?: boolean
}>()
</script>

<template>
  <CodeXml v-if="expanded" size="1em" />
  <ChevronsLeftRight v-else size="1em" />
</template>
