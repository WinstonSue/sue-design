# Custom indicator

## Description (en-US)

Custom indicator.

## Source

```vue
<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { EllipsisOutlined } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

const ref1 = shallowRef()
const ref2 = shallowRef()
const ref3 = shallowRef()
const open = shallowRef(false)

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: ref1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: ref2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: ref3,
  },
]

function indicatorsRender(current: number, total: number) {
  return `${current + 1} / ${total}`
}
</script>

<template>
  <yc-button type="primary" @click="open = true">
    Begin Tour
  </yc-button>
  <yc-divider />
  <yc-space>
    <yc-button ref="ref1">
      Upload
    </yc-button>
    <yc-button ref="ref2" type="primary">
      Save
    </yc-button>
    <yc-button ref="ref3">
      <template #icon>
        <EllipsisOutlined />
      </template>
    </yc-button>
  </yc-space>
  <yc-tour
    v-model:open="open"
    :steps="steps"
    :indicators-render="indicatorsRender"
  />
</template>
```
