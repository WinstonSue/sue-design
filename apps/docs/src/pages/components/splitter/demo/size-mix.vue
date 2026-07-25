<docs lang="zh-CN">
混合使用像素和百分比来设置面板大小。
</docs>

<docs lang="en-US">
Mix using pixels and percentages to set panel size.
</docs>

<script setup lang="ts">
import { computed, ref } from 'vue'

const sizeBucket = ref(1)

interface SizeBucket {
  defaultSize?: number | string
  min: number | string
  max?: number | string
}

const SIZE_BUCKETS_1: SizeBucket[] = [
  {
    defaultSize: 100,
    min: 100,
    max: 200,
  },
  {
    min: 100,
    max: 200,
  },
  {
    min: '20%',
  },
]

const SIZE_BUCKETS_2: SizeBucket[] = [
  {
    min: 300,
  },
  {
    min: 100,
    max: 200,
  },
  {
    min: 600,
  },
]

const SIZE_BUCKETS = computed(() => sizeBucket.value === 1 ? SIZE_BUCKETS_1 : SIZE_BUCKETS_2)
</script>

<template>
  <div>
    <yc-radio-group
      v-model:value="sizeBucket"
      style="margin-bottom: 16px"
    >
      <yc-radio-button :value="1">
        Size Bucket 1
      </yc-radio-button>
      <yc-radio-button :value="2">
        Size Bucket 2
      </yc-radio-button>
    </yc-radio-group>
    <yc-splitter
      :key="sizeBucket"
      style="height: 300px;  box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    >
      <yc-splitter-panel
        :default-size="SIZE_BUCKETS?.[0]?.defaultSize"
        :min="SIZE_BUCKETS[0]?.min"
        :max="SIZE_BUCKETS?.[0]?.max"
      >
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel
        :min="SIZE_BUCKETS?.[1]?.min"
        :max="SIZE_BUCKETS?.[1]?.max"
      >
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel :min="SIZE_BUCKETS?.[2]?.min">
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Third
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
    </yc-splitter>
  </div>
</template>
