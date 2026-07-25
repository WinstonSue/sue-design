# _semantic

## Source

```vue
<script setup lang="ts">
import { computed } from 'vue'
import { SemanticPreview } from '@/components/semantic'
import { useComponentLocale } from '@/composables/use-locale'
import { locales } from '../locales'

const { t } = useComponentLocale(locales)

const semantics = computed(() => [
  { name: 'root', desc: t('root') },
  { name: 'item', desc: t('item') },
  { name: 'separator', desc: t('separator') },
])
</script>

<template>
  <SemanticPreview
    component-name="Space"
    :semantics="semantics"
  >
    <template #default="{ classes }">
      <yc-space :classes="classes">
        <template #separator>
          <yc-divider vertical />
        </template>
        <yc-button type="primary">
          Primary
        </yc-button>
        <yc-button>Default</yc-button>
        <yc-button type="dashed">
          Dashed
        </yc-button>
      </yc-space>
    </template>
  </SemanticPreview>
</template>
```
