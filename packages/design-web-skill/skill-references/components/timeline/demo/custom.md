# Custom

## Description (en-US)

Set a node as an icon or other custom element.

## Source

```vue
<script setup lang="ts">
import { ClockCircleOutlined } from '@ylib/design-web'
import { theme } from '@ylib/design-web'
import { h } from 'vue'

const { token } = theme.useToken()

const items = [
  {
    content: 'Create a services site 2015-09-01',
  },
  {
    content: 'Solve initial network problems 2015-09-01',
  },
  {
    icon: () => h(ClockCircleOutlined, {
      style: {
        fontSize: '20px',
        background: token.value.colorBgContainer,
      },
    }),
    color: 'red',
    content: 'Technical testing 2015-09-01',
  },
  {
    content: 'Network problems being solved 2015-09-01',
  },
]
</script>

<template>
  <yc-timeline :items="items" />
</template>
```
