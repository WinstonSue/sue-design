<docs lang="zh-CN">
垂直分割面板。
</docs>

<docs lang="en-US">
Vertical split panel.
</docs>

<template>
  <yc-splitter orientation="vertical" style="height: 300px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
    <yc-splitter-panel>
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          First
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
    <yc-splitter-panel>
      <yc-flex justify="center" align="center" style="height: 100%">
        <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Second
        </yc-editable-text>
      </yc-flex>
    </yc-splitter-panel>
  </yc-splitter>
</template>
