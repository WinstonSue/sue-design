<docs lang="zh-CN">
通过 `order` 来改变元素的排序。
</docs>

<docs lang="en-US">
To change the element order by `order`.
</docs>

<template>
  <yc-divider title-placement="left">
    Normal
  </yc-divider>
  <yc-row class="row-demo">
    <yc-col :span="6" :order="4">
      1 col-order-4
    </yc-col>
    <yc-col :span="6" :order="3">
      2 col-order-3
    </yc-col>
    <yc-col :span="6" :order="2">
      3 col-order-2
    </yc-col>
    <yc-col :span="6" :order="1">
      4 col-order-1
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    Responsive
  </yc-divider>
  <yc-row class="row-demo">
    <yc-col
      :span="6"
      :xs="{ order: 1 }"
      :sm="{ order: 2 }"
      :md="{ order: 3 }"
      :lg="{ order: 4 }"
    >
      1 col-order-responsive
    </yc-col>
    <yc-col
      :span="6"
      :xs="{ order: 2 }"
      :sm="{ order: 1 }"
      :md="{ order: 4 }"
      :lg="{ order: 3 }"
    >
      2 col-order-responsive
    </yc-col>
    <yc-col
      :span="6"
      :xs="{ order: 3 }"
      :sm="{ order: 4 }"
      :md="{ order: 2 }"
      :lg="{ order: 1 }"
    >
      3 col-order-responsive
    </yc-col>
    <yc-col
      :span="6"
      :xs="{ order: 4 }"
      :sm="{ order: 3 }"
      :md="{ order: 1 }"
      :lg="{ order: 2 }"
    >
      4 col-order-responsive
    </yc-col>
  </yc-row>
</template>

<style scoped>
.row-demo {
  padding: 8px 0;
  text-align: center;
  background: rgba(128, 128, 128, 0.08);
}
</style>
