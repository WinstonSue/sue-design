import { CircleAlert, CircleCheck, CircleX, Clock, RefreshCw } from '@lucide/vue'
<docs lang="zh-CN">
预设五种状态颜色，可以通过设置 `color` 为 `success`、 `processing`、`error`、`default`、`warning` 来代表不同的状态。
</docs>

<docs lang="en-US">
We preset five different colors, you can set color property such as `success`,`processing`,`error`,`default` and `warning` to indicate specific status.
</docs>

<script setup lang="ts">

const variants = ['filled', 'solid', 'outlined'] as const
const presets = [
  { status: 'success', icon: CircleCheck },
  { status: 'processing', icon: RefreshCw },
  { status: 'warning', icon: CircleAlert },
  { status: 'error', icon: CircleX },
  { status: 'default', icon: Clock },
]
</script>

<template>
  <div v-for="variant in variants" :key="variant">
    <sue-divider title-placement="start">
      {{ variant }}
    </sue-divider>
    <sue-flex gap="small" wrap align="center">
      <template v-for="preset in presets" :key="preset.status">
        <sue-tag :variant="variant" :color="preset.status">
          <template #icon>
            <component :is="preset.icon" :spin="preset.icon === RefreshCw" />
          </template>
          {{ preset.status }}
        </sue-tag>
      </template>
    </sue-flex>
  </div>
</template>
