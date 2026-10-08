# _semantic

## Source

```vue
<script setup lang="ts">
import { Upload } from '@lucide/vue'
import { computed } from 'vue'
import { SemanticPreview } from '@/components/semantic'
import { useComponentLocale } from '@/composables/use-locale'
import { locales } from '../locales'

const { t } = useComponentLocale(locales)

const semantics = computed(() => [
  { name: 'root', desc: t('root'), version: '1.0.0' },
  { name: 'list', desc: t('list'), version: '1.0.0' },
  { name: 'item', desc: t('item'), version: '1.0.0' },
])

const defaultFileList = [
  { uid: '1', name: 'xxx.png', status: 'uploading', url: '/demo/placeholder.svg', percent: 33 },
  { uid: '2', name: 'yyy.png', status: 'done', url: '/demo/cover.svg' },
  { uid: '3', name: 'zzz.png', status: 'error', response: 'Server Error 500', url: '/demo/logo.svg' },
]
</script>

<template>
  <SemanticPreview
    component-name="Upload"
    :semantics="semantics"
  >
    <template #default="{ classes }">
      <sue-upload
        action="/upload"
        :default-file-list="defaultFileList"
        :classes="classes"
      >
        <sue-button>
          <template #icon>
            <Upload />
          </template>
          Upload
        </sue-button>
      </sue-upload>
    </template>
  </SemanticPreview>
</template>
```
