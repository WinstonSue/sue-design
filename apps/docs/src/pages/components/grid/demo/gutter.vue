<docs lang="zh-CN">
栅格常常需要和间隔进行配合，你可以使用 `Row` 的 `gutter` 属性，我们推荐使用 `(16 + 8n)px` 作为栅格间隔（n 是自然数）。

如果要支持响应式，可以写成 `{ xs: 8, sm: 16, md: 24, lg: 32 }`。

如果需要垂直间距，可以写成数组形式 `[水平间距, 垂直间距]`。
</docs>

<docs lang="en-US">
You can use the `gutter` property of `Row` as grid spacing. We recommend `(16 + 8n)px` (`n` stands for natural number).

For responsive spacing, set it as an object like `{ xs: 8, sm: 16, md: 24, lg: 32 }`.

For vertical spacing, use an array `[horizontal, vertical]`.
</docs>

<template>
  <yc-divider title-placement="left">
    Horizontal
  </yc-divider>
  <yc-row :gutter="16">
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    Responsive
  </yc-divider>
  <yc-row :gutter="{ xs: 8, sm: 16, md: 24, lg: 32 }">
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    Vertical
  </yc-divider>
  <yc-row :gutter="[16, 24]">
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
    <yc-col :span="6" class="gutter-row">
      <div class="gutter-box">
        col-6
      </div>
    </yc-col>
  </yc-row>
</template>

<style scoped>
.gutter-box {
  padding: 8px 0;
  color: #fff;
  text-align: center;
  background: #0092ff;
}
</style>
