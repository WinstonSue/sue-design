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
  <sue-tabs v-model:active-key="activeKey" :items="items">
    <template #contentRender="{ index }">
      <template v-if="index === 1">
        <sue-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
          <sue-splitter-panel collapsible>
            <sue-flex justify="center" align="center" style="height: 100%">
              <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
                1
              </sue-editable-text>
            </sue-flex>
          </sue-splitter-panel>
          <sue-splitter-panel :collapsible="{ start: true }">
            <sue-flex justify="center" align="center" style="height: 100%">
              <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
                2
              </sue-editable-text>
            </sue-flex>
          </sue-splitter-panel>
          <sue-splitter-panel>
            <sue-flex justify="center" align="center" style="height: 100%">
              <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
                3
              </sue-editable-text>
            </sue-flex>
          </sue-splitter-panel>
        </sue-splitter>
      </template>
    </template>
  </sue-tabs>
</template>
