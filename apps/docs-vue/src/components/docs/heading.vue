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
  <yc-editable-text v-if="frontmatter && frontmatter.title" style="font-size: 32px;position: relative">
    <yc-space>
      <span>{{ frontmatter?.title }}</span>
      <span>{{ frontmatter?.subtitle }}</span>
    </yc-space>
  </yc-editable-text>
  {{ frontmatter?.description }}
</template>
