# Grid Gutter

## Description (en-US)

You can use the `gutter` property of `Row` as grid spacing. We recommend `(16 + 8n)px` (`n` stands for natural number).

For responsive spacing, set it as an object like `{ xs: 8, sm: 16, md: 24, lg: 32 }`.

For vertical spacing, use an array `[horizontal, vertical]`.

## Source

```vue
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
```
