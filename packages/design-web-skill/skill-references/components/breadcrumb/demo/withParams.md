# With Params

## Description (en-US)

With route params.

## Source

```vue
<script setup lang="ts">
import type { BreadcrumbItemType } from '@ylib/design-web'

const items: BreadcrumbItemType[] = [
  {
    title: 'Users',
  },
  {
    title: ':id',
    href: '',
  },
]
</script>

<template>
  <yc-breadcrumb :items="items" :params="{ id: 1 }" />
</template>
```
