<docs lang="zh-CN">
从堆叠到水平排列。

使用一组 `Row` 和 `Col` 创建基础栅格，所有列（Col）必须放在 `Row` 内。
</docs>

<docs lang="en-US">
From the stack to the horizontal arrangement.

Create a basic grid using a single set of `Row` and `Col`. All `Col` must be placed inside a `Row`.
</docs>

<template>
  <sue-row>
    <sue-col :span="24">
      col
    </sue-col>
  </sue-row>

  <sue-row>
    <sue-col :span="12">
      col-12
    </sue-col>
    <sue-col :span="12">
      col-12
    </sue-col>
  </sue-row>
  <sue-row>
    <sue-col :span="8">
      col-8
    </sue-col>
    <sue-col :span="8">
      col-8
    </sue-col>
    <sue-col :span="8">
      col-8
    </sue-col>
  </sue-row>
  <sue-row>
    <sue-col :span="6">
      col-6
    </sue-col>
    <sue-col :span="6">
      col-6
    </sue-col>
    <sue-col :span="6">
      col-6
    </sue-col>
    <sue-col :span="6">
      col-6
    </sue-col>
  </sue-row>
</template>
