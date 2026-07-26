<docs lang="zh-CN">
通过 `defaultSize` 设置默认大小，使用 `min` 和 `max` 限制面板的大小。
</docs>

<docs lang="en-US">
Set the default size with `defaultSize`, and restrict the panel size with `min` and `max`.
</docs>

<template>
  <sue-splitter style="height: 200px;box-shadow: 0 0 10px rgba(0,0,0,0.1)">
    <sue-splitter-panel default-size="40%" min="20%" max="70%">
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          First
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
    <sue-splitter-panel>
      <sue-flex justify="center" align="center" style="height: 100%">
        <sue-editable-text type="secondary" :level="5" style="white-space: nowrap">
          Second
        </sue-editable-text>
      </sue-flex>
    </sue-splitter-panel>
  </sue-splitter>
</template>
