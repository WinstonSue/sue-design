<docs lang="zh-CN">
典型的页面布局。
</docs>

<docs lang="en-US">
Classic page layouts.
</docs>

<template>
  <yc-flex gap="middle" wrap>
    <yc-layout class="demo-layout">
      <yc-layout-header class="demo-header">
        Header
      </yc-layout-header>
      <yc-layout-content class="demo-content">
        Content
      </yc-layout-content>
      <yc-layout-footer class="demo-footer">
        Footer
      </yc-layout-footer>
    </yc-layout>

    <yc-layout class="demo-layout">
      <yc-layout-header class="demo-header">
        Header
      </yc-layout-header>
      <yc-layout>
        <yc-layout-sider width="25%" class="demo-sider">
          Sider
        </yc-layout-sider>
        <yc-layout-content class="demo-content">
          Content
        </yc-layout-content>
      </yc-layout>
      <yc-layout-footer class="demo-footer">
        Footer
      </yc-layout-footer>
    </yc-layout>

    <yc-layout class="demo-layout">
      <yc-layout-header class="demo-header">
        Header
      </yc-layout-header>
      <yc-layout>
        <yc-layout-content class="demo-content">
          Content
        </yc-layout-content>
        <yc-layout-sider width="25%" class="demo-sider">
          Sider
        </yc-layout-sider>
      </yc-layout>
      <yc-layout-footer class="demo-footer">
        Footer
      </yc-layout-footer>
    </yc-layout>

    <yc-layout class="demo-layout">
      <yc-layout-sider width="25%" class="demo-sider">
        Sider
      </yc-layout-sider>
      <yc-layout>
        <yc-layout-header class="demo-header">
          Header
        </yc-layout-header>
        <yc-layout-content class="demo-content">
          Content
        </yc-layout-content>
        <yc-layout-footer class="demo-footer">
          Footer
        </yc-layout-footer>
      </yc-layout>
    </yc-layout>
  </yc-flex>
</template>

<style scoped>
.demo-layout {
  border-radius: 8px;
  overflow: hidden;
  width: calc(50% - 8px);
  max-width: calc(50% - 8px);
}

.demo-header {
  text-align: center;
  color: #fff;
  height: 64px;
  padding-inline: 48px;
  line-height: 64px;
  background-color: #4096ff;
}

.demo-content {
  text-align: center;
  min-height: 120px;
  line-height: 120px;
  color: #fff;
  background-color: #0958d9;
}

.demo-sider {
  text-align: center;
  line-height: 120px;
  color: #fff;
  background-color: #1677ff;
}

.demo-footer {
  text-align: center;
  color: #fff;
  background-color: #4096ff;
}
</style>
