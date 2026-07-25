<docs lang="zh-CN">
通过 `defaultSize` 设置默认大小，使用 `min` 和 `max` 限制面板的大小。
</docs>

<docs lang="en-US">
Set the default size with `defaultSize`, and restrict the panel size with `min` and `max`.
</docs>

<template>
  <yc-splitter style="height: 200px;box-shadow: 0 0 10px rgba(0,0,0,0.1)">
    <yc-splitter-panel default-size="40%" min="20%" max="70%">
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
