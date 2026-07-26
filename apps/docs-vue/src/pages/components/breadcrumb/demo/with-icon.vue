<script setup lang="ts">
import { HomeOutlined, UserOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const items = [
  {
    href: '',
    title: h(HomeOutlined),
  },
  {
    href: '',
    title: h('span', {}, [h(UserOutlined), h('span', ' Application List')]),
  },
  {
    title: 'Application',
  },
]
</script>

<template>
  <sue-breadcrumb :items="items" />
</template>
