<script setup lang="ts">

import { House, User } from '@lucide/vue'
import { h } from 'vue'

const items = [
  {
    href: '',
    title: h(House),
  },
  {
    href: '',
    title: h('span', {}, [h(User), h('span', ' Application List')]),
  },
  {
    title: 'Application',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items" />
</template>
