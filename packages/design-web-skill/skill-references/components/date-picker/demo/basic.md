# Basic

## Description (en-US)

Basic use case. Users can select or input a date in a panel.

## Source

```vue
<script setup lang="ts">
import { shallowRef } from 'vue'

const date = shallowRef()
const week = shallowRef()
const month = shallowRef()
const year = shallowRef()
const quarter = shallowRef()
</script>

<template>
  <yc-space vertical>
    <yc-date-picker v-model:value="date" />
    <yc-date-picker v-model:value="week" picker="week" />
    <yc-date-picker v-model:value="month" picker="month" />
    <yc-date-picker v-model:value="quarter" picker="quarter" />
    <yc-date-picker v-model:value="year" picker="year" />
  </yc-space>
</template>
```
