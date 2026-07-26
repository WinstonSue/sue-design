<docs lang="zh-CN">
不包裹任何元素即是独立使用，可自定样式展现。
> 在右上角的 badge 则限定为红色。
</docs>

<docs lang="en-US">
Used in standalone when children is empty.
</docs>

<script setup lang="ts">
import { ClockCircleOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const show = ref(true)
</script>

<template>
  <sue-space>
    <sue-switch v-model:checked="show" />
    <sue-badge :count="show ? 11 : 0" show-zero color="#faad14" />
    <sue-badge :count="show ? 25 : 0" />
    <sue-badge :count="show ? 1 : 0">
      <template #count>
        <ClockCircleOutlined style="color: #f5222d" />
      </template>
    </sue-badge>
    <sue-badge
      class="site-badge-count-109"
      :count="show ? 109 : 0"
      :style="{ backgroundColor: '#52c41a' }"
    />
  </sue-space>
</template>
