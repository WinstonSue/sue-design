<docs lang="zh-CN">
可以通过 `placement` 手动指定弹出的位置。
</docs>

<docs lang="en-US">
You can manually specify the position of the popup via `placement`.
</docs>

<script setup lang="ts">
import type { DatePickerProps } from '@sue/design-web-vue'
import { shallowRef } from 'vue'

type PlacementType = DatePickerProps['placement']

const placement = shallowRef<PlacementType>('topLeft')
</script>

<template>
  <yc-space vertical :size="12">
    <yc-radio-group v-model:value="placement">
      <yc-radio-button value="topLeft">
        topLeft
      </yc-radio-button>
      <yc-radio-button value="topRight">
        topRight
      </yc-radio-button>
      <yc-radio-button value="bottomLeft">
        bottomLeft
      </yc-radio-button>
      <yc-radio-button value="bottomRight">
        bottomRight
      </yc-radio-button>
    </yc-radio-group>
    <yc-date-picker :placement="placement" />
    <yc-range-picker :placement="placement" />
  </yc-space>
</template>
