<docs lang="zh-CN">
多选下自动收缩标签的响应式场景。不建议在大型表单场景下使用，因为响应式计算有性能消耗。
</docs>

<docs lang="en-US">
Auto collapse to tag with responsive case. Not recommend use in large form case since responsive calculation has a perf cost.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const options = Array.from({ length: 26 }, (_, i) => {
  const value = (i + 10).toString(36) + (i + 10)
  return { label: `Long Label: ${value}`, value }
})

const value = shallowRef(['a10', 'c12', 'h17', 'j19', 'k20'])
const value1 = shallowRef(['a10', 'c12', 'h17', 'j19'])
</script>

<template>
  <yc-space vertical style="width: 100%">
    <yc-select
      v-model:value="value"
      mode="multiple"
      style="width: 100%"
      :options="options"
      placeholder="Select Item..."
      max-tag-count="responsive"
    />
    <yc-select
      mode="multiple"
      style="width: 100%"
      disabled
      :options="options"
      placeholder="Select Item..."
      max-tag-count="responsive"
    />
    <yc-select
      v-model:value="value1"
      mode="multiple"
      style="width: 100%"
      :options="options"
      placeholder="Select Item..."
      max-tag-count="responsive"
    >
      <template #maxTagPlaceholder="omittedValues">
        <yc-tooltip>
          <template #title>
            {{ omittedValues.map((v: any) => v.label).join(', ') }}
          </template>
          <span>Hover Me</span>
        </yc-tooltip>
      </template>
    </yc-select>
  </yc-space>
</template>
