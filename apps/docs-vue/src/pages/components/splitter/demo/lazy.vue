<docs lang="zh-CN">
延迟渲染模式，只有在鼠标移动时才会更新面板大小。适用于大型页面，避免频繁重渲染导致卡顿。
</docs>

<docs lang="en-US">
Lazy rendering mode, only updates panel size when mouse moves. Suitable for large pages to avoid frequent re-rendering causing lag.
</docs>

<template>
  <yc-space vertical style="width: 100%">
    <yc-splitter lazy style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)">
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
    <yc-splitter
      lazy
      orientation="vertical"
      style="height: 200px; box-shadow: 0 0 10px rgba(0, 0, 0, 0.1)"
    >
      <yc-splitter-panel default-size="40%" min="30%" max="70%">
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
  </yc-space>
</template>
