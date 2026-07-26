<docs lang="zh-CN">
使用 `title` 标签单独展示时间。
</docs>

<docs lang="en-US">
Use `title` show time alone.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const mode = ref<'start' | 'alternate' | 'end'>('start')

const items = [
  {
    title: '2015-09-01',
    content: 'Create a services',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Solve initial network problems',
  },
  {
    content: 'Technical testing',
  },
  {
    title: '2015-09-01 09:12:11',
    content: 'Network problems being solved',
  },
]
</script>

<template>
  <div>
    <yc-radio-group v-model:value="mode" :style="{ marginBottom: '20px' }">
      <yc-radio value="start">
        Start
      </yc-radio>
      <yc-radio value="end">
        End
      </yc-radio>
      <yc-radio value="alternate">
        Alternate
      </yc-radio>
    </yc-radio-group>
    <yc-timeline :mode="mode" :items="items" />
  </div>
</template>
