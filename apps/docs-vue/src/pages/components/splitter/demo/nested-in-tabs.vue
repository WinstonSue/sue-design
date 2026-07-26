<docs lang="zh-CN">
在 Tabs 组件中嵌套 Splitter。
</docs>

<docs lang="en-US">
Nested Splitter in Tabs component.
</docs>

<script setup lang="ts">
import { shallowRef } from 'vue'

const items = [
  {
    key: '1',
    label: 'General',
    content: 'Content of Tab Pane 1',
  },
  {
    key: '2',
    label: 'Splitter Tab',
  },
]
const activeKey = shallowRef('1')
</script>

<template>
  <yc-tabs v-model:active-key="activeKey" :items="items">
    <template #contentRender="{ index }">
      <template v-if="index === 1">
        <yc-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
          <yc-splitter-panel collapsible>
            <yc-flex justify="center" align="center" style="height: 100%">
              <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
                1
              </yc-editable-text>
            </yc-flex>
          </yc-splitter-panel>
          <yc-splitter-panel :collapsible="{ start: true }">
            <yc-flex justify="center" align="center" style="height: 100%">
              <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
                2
              </yc-editable-text>
            </yc-flex>
          </yc-splitter-panel>
          <yc-splitter-panel>
            <yc-flex justify="center" align="center" style="height: 100%">
              <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
                3
              </yc-editable-text>
            </yc-flex>
          </yc-splitter-panel>
        </yc-splitter>
      </template>
    </template>
  </yc-tabs>
</template>
