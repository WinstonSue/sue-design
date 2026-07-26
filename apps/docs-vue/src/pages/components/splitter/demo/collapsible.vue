<docs lang="zh-CN">
可折叠的面板。
</docs>

<docs lang="en-US">
Collapsible panel.
</docs>

<template>
  <yc-flex vertical gap="middle">
    <yc-splitter style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
      <yc-splitter-panel collapsible min="20%">
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel collapsible>
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
    </yc-splitter>
    <yc-splitter
      orientation="vertical"
      style="height: 300px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    >
      <yc-splitter-panel collapsible min="20%">
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            First
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
      <yc-splitter-panel collapsible>
        <yc-flex justify="center" align="center" style="height: 100%">
          <yc-editable-text type="secondary" :level="5" style="white-space: nowrap">
            Second
          </yc-editable-text>
        </yc-flex>
      </yc-splitter-panel>
    </yc-splitter>
  </yc-flex>
</template>
