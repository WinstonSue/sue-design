<docs lang="zh-CN">
嵌套使用 Splitter 实现复杂布局。
</docs>

<docs lang="en-US">
Nested Splitter for complex layout.
</docs>

<script setup lang="ts">
</script>

<template>
  <yc-splitter style="height: 300px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
    <yc-splitter-panel collapsible>
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Left
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
    <yc-splitter-panel>
      <yc-splitter orientation="vertical">
        <yc-splitter-panel>
          <yc-flex justify="center" align="center" style="height: 100%">
            <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
              Top
            </yc-editable-text>
          </yc-flex>
        </yc-splitter-panel>
        <yc-splitter-panel>
          <yc-flex justify="center" align="center" style="height: 100%">
            <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
              Bottom
            </yc-editable-text>
          </yc-flex>
        </yc-splitter-panel>
      </yc-splitter>
    </yc-splitter-panel>
  </yc-splitter>
</template>
