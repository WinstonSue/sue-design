<script setup lang="ts">
import { HomeOutlined, UserOutlined } from '@ylib/design-web'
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
  <yc-breadcrumb :items="items" />
</template>
