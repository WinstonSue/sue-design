<script setup lang="ts">
import type { Frontmatter } from '@/composables/doc-page.ts'
import { computed } from 'vue'
import { usePageInfo } from '@/composables/doc-page.ts'

defineOptions({
  name: 'DocHeading',
})

const props = defineProps<{
  frontmatter?: Frontmatter
}>()

const pageInfo = usePageInfo()
const frontmatter = computed(() => props?.frontmatter ?? pageInfo.frontmatter)
</script>

<template>
  <header v-if="frontmatter?.title" class="sue-doc-heading">
    <h1>{{ frontmatter.title }}</h1>
    <p v-if="frontmatter.subtitle" class="sue-doc-heading-subtitle">{{ frontmatter.subtitle }}</p>
    <p v-if="frontmatter.description" class="sue-doc-heading-description">{{ frontmatter.description }}</p>
  </header>
</template>
