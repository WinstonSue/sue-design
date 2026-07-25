# SFC Mode

## Description (en-US)

Support SFC mode using `yc-breadcrumb-item` and `yc-breadcrumb-separator` with dropdown menu.

## Source

```vue
<script setup lang="ts">
import { h } from 'vue'

const menuItems = [
  {
    key: '1',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.alipay.com/' }, 'General'),
  },
  {
    key: '2',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.taobao.com/' }, 'Layout'),
  },
  {
    key: '3',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: 'http://www.tmall.com/' }, 'Navigation'),
  },
]
</script>

<template>
  <yc-breadcrumb separator="">
    <yc-breadcrumb-item>
      Antdv Next
    </yc-breadcrumb-item>
    <yc-breadcrumb-separator>
      >
    </yc-breadcrumb-separator>
    <yc-breadcrumb-item href="">
      Component
    </yc-breadcrumb-item>
    <yc-breadcrumb-separator />
    <yc-breadcrumb-item href="" :menu="{ items: menuItems }">
      General
    </yc-breadcrumb-item>
    <yc-breadcrumb-separator />
    <yc-breadcrumb-item>
      Button
    </yc-breadcrumb-item>
  </yc-breadcrumb>
</template>
```
