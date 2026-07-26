<docs lang="zh-CN">
使用 `gap` 参数来控制高亮区域的边距和圆角。
</docs>

<docs lang="en-US">
Using `gap` to control the radius of highlight area and the offset between highlight area and the element.
</docs>

<script setup lang="ts">
import type { TourStepItem } from '@sue/design-web-vue'
import { computed, ref, shallowRef } from 'vue'

const tourNodeRef = shallowRef()
const open = ref(false)

const radius = ref(8)
const offsetX = ref(2)
const offsetY = ref(2)
const offset = ref(2)
const offsetDirection = ref<'both' | 'individual'>('individual')

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: tourNodeRef,
  },
]

const gap = computed(() => {
  const offsetValue = offsetDirection.value === 'both'
    ? offset.value
    : [offsetX.value, offsetY.value]
  return {
    offset: offsetValue,
    radius: radius.value,
  } as {
    offset: number | [number, number]
    radius: number
  }
})
</script>

<template>
  <div ref="tourNodeRef">
    <yc-button type="primary" @click="open = true">
      Begin Tour
    </yc-button>
    <yc-space vertical style="display: flex; margin-top: 12px">
      <yc-row>
        <yc-col :span="6">
          <yc-editable-text>Radius:</yc-editable-text>
        </yc-col>
        <yc-col :span="12">
          <yc-slider v-model:value="radius" />
        </yc-col>
      </yc-row>
      <yc-row>
        <yc-col :span="6">
          <yc-editable-text>Offset:</yc-editable-text>
        </yc-col>
        <yc-col :span="12">
          <yc-slider
            v-model:value="offset"
            :max="50"
            @change="offsetDirection = 'both'"
          />
        </yc-col>
      </yc-row>
      <yc-row>
        <yc-col :span="6">
          <yc-editable-text>Horizontal offset:</yc-editable-text>
        </yc-col>
        <yc-col :span="12">
          <yc-slider
            v-model:value="offsetX"
            :max="50"
            @change="offsetDirection = 'individual'"
          />
        </yc-col>
      </yc-row>
      <yc-row>
        <yc-col :span="6">
          <yc-editable-text>Vertical offset:</yc-editable-text>
        </yc-col>
        <yc-col :span="12">
          <yc-slider
            v-model:value="offsetY"
            :max="50"
            @change="offsetDirection = 'individual'"
          />
        </yc-col>
      </yc-row>
    </yc-space>
    <yc-tour v-model:open="open" :steps="steps" :gap="gap" />
  </div>
</template>
