<docs lang="zh-CN">
通过 `size` 和 `onResize` 控制面板大小。
</docs>

<docs lang="en-US">
Control panel size with `size` and `onResize`.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const sizes = ref<(number | string)[]>(['50%', '50%'])
const enabled = ref(true)

function handleResize(newSizes: number[]) {
  sizes.value = newSizes
}

function handleReset() {
  sizes.value = ['50%', '50%']
}
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-splitter
      style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
      @resize="handleResize"
    >
      <yc-splitter-panel :size="sizes[0]" :resizable="enabled">
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel :size="sizes[1]">
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
    </yc-splitter>
    <yc-flex gap="middle" justify="space-between">
      <yc-switch
        v-model:checked="enabled"
        checked-children="Enabled"
        un-checked-children="Disabled"
      />
      <yc-button @click="handleReset">
        Reset
      </yc-button>
    </yc-flex>
  </yc-flex>
</template>
