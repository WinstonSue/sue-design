<docs lang="zh-CN">
Col 提供 `flex` 属性以支持填充。
</docs>

<docs lang="en-US">
Col provides `flex` to support filling the rest space.
</docs>

<template>
  <yc-divider title-placement="left">
    Percentage columns
  </yc-divider>
  <yc-row>
    <yc-col :flex="2" class="flex-col">
      2 / 5
    </yc-col>
    <yc-col :flex="3" class="flex-col">
      3 / 5
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    Fill rest
  </yc-divider>
  <yc-row>
    <yc-col flex="100px" class="flex-col">
      100px
    </yc-col>
    <yc-col flex="auto" class="flex-col">
      Fill Rest
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    Raw flex style
  </yc-divider>
  <yc-row>
    <yc-col flex="1 1 200px" class="flex-col">
      1 1 200px
    </yc-col>
    <yc-col flex="0 1 300px" class="flex-col">
      0 1 300px
    </yc-col>
  </yc-row>

  <yc-row :wrap="false">
    <yc-col flex="none" class="flex-col">
      <div class="flex-none">
        none
      </div>
    </yc-col>
    <yc-col flex="auto" class="flex-col">
      auto with no-wrap
    </yc-col>
  </yc-row>
</template>

<style scoped>
.flex-col {
  padding: 8px 0;
  color: #fff;
  text-align: center;
  background: #0092ff;
}
.flex-none {
  padding: 0 16px;
}
</style>
