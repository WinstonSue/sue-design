<docs lang="zh-CN">
多个面板分割。
</docs>

<docs lang="en-US">
Multiple panels split.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
    <yc-splitter-panel collapsible>
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 1
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
    <yc-splitter-panel :collapsible="{ start: true }">
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 2
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
    <yc-splitter-panel>
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Panel 3
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
  </yc-splitter>
</template>
