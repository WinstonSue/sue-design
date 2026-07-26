<docs lang="zh-CN">
通过 `showCollapsibleIcon` 控制折叠图标的显示。
</docs>

<docs lang="en-US">
Control the display of collapsible icon with `showCollapsibleIcon`.
</docs>

<script setup lang="ts">
import { ref } from 'vue'

const showIconMode = ref<'auto' | boolean>(true)

const options = [
  { label: 'Auto', value: 'auto' },
  { label: 'True', value: true },
  { label: 'False', value: false },
]
</script>

<template>
  <yc-flex vertical :gap="20">
    <yc-flex :gap="5">
      <p>ShowCollapsibleIcon:</p>
      <yc-radio-group v-model:value="showIconMode" :options="options" />
    </yc-flex>
    <yc-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
      <yc-splitter-panel
        :collapsible="{ start: true, end: true, showCollapsibleIcon: showIconMode }"
        min="20%"
      >
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel
        :collapsible="{ start: true, end: true, showCollapsibleIcon: showIconMode }"
      >
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel
        :collapsible="{ start: true, end: true, showCollapsibleIcon: showIconMode }"
      >
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Third
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
    </yc-splitter>
  </yc-flex>
</template>
