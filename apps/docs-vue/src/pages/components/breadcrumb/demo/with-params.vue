<script setup lang="ts">
const items = [
  {
    title: 'Users',
  },
  {
    title: ':id',
    href: '',
  },
]
const params = { id: 1 }
</script>

<template>
  <yc-breadcrumb :items="items" :params="params" />
</template>
