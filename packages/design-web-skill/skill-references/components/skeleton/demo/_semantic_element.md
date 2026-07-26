# _semantic_element

## Source

```vue
<script setup lang="ts">
import type { SegmentedOptions } from '@sue/design-web-vue'
import { computed, ref } from 'vue'
import { SemanticPreview } from '@/components/semantic'
import { useComponentLocale } from '@/composables/use-locale'
import { locales } from '../locales'

type SkeletonElement = 'Avatar' | 'Button' | 'Input' | 'Image' | 'Node'
const internalOptions: SegmentedOptions = ['Avatar', 'Button', 'Input', 'Image', 'Node']

const element = ref<SkeletonElement>('Avatar')

const componentMap: Record<SkeletonElement, string> = {
  Avatar: 'yc-skeleton-avatar',
  Button: 'yc-skeleton-button',
  Input: 'yc-skeleton-input',
  Image: 'yc-skeleton-image',
  Node: 'yc-skeleton-node',
}

const { t } = useComponentLocale(locales)

const semantics = computed(() => [
  { name: 'root', desc: t('element.root'), version: '1.0.0' },
  { name: 'content', desc: t('element.content'), version: '1.0.0' },
])

const componentName = computed(() => `Skeleton.${element.value}`)
const currentComponent = computed(() => componentMap[element.value])
</script>

<template>
  <SemanticPreview
    :component-name="componentName"
    :semantics="semantics"
  >
    <template #default="{ classes }">
      <yc-flex vertical :style="{ width: 'fit-content', marginInlineEnd: 'auto' }">
        <yc-segmented v-model:value="element" :options="internalOptions" />
        <yc-divider title-placement="start" plain>
          {{ t('element.preview') }}
        </yc-divider>
        <component :is="currentComponent" :classes="classes" />
      </yc-flex>
    </template>
  </SemanticPreview>
</template>
```
