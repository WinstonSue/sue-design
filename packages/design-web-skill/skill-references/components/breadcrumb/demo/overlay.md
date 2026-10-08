# Bread crumbs with drop down menu

## Description (en-US)

Breadcrumbs support drop down menu.

## Source

```vue
<script setup lang="ts">
import { h } from 'vue'

const menuItems = [
  {
    key: '1',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: '#' }, 'General'),
  },
  {
    key: '2',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: '#' }, 'Layout'),
  },
  {
    key: '3',
    label: h('a', { target: '_blank', rel: 'noopener noreferrer', href: '#' }, 'Navigation'),
  },
]

const items = [
  {
    title: 'Sue Design',
  },
  {
    title: 'Component',
    href: '',
  },
  {
    title: 'General',
    href: '',
    menu: { items: menuItems },
  },
  {
    title: 'Button',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items" />
</template>
```
