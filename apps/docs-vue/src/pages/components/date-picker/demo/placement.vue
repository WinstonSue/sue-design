<docs lang="zh-CN">
可以通过 `placement` 手动指定弹出的位置。
</docs>

<docs lang="en-US">
You can manually specify the position of the popup via `placement`.
</docs>

<script setup lang="ts">
import type { DatePickerProps } from '@w-sue/design-web-vue'
import { shallowRef } from 'vue'

type PlacementType = DatePickerProps['placement']

const placement = shallowRef<PlacementType>('topLeft')
</script>

<template>
  <sue-space vertical :size="12">
    <sue-radio-group v-model:value="placement">
      <sue-radio-button value="topLeft">
        topLeft
      </sue-radio-button>
      <sue-radio-button value="topRight">
        topRight
      </sue-radio-button>
      <sue-radio-button value="bottomLeft">
        bottomLeft
      </sue-radio-button>
      <sue-radio-button value="bottomRight">
        bottomRight
      </sue-radio-button>
    </sue-radio-group>
    <sue-date-picker :placement="placement" />
    <sue-range-picker :placement="placement" />
  </sue-space>
</template>
