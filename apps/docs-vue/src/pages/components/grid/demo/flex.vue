<docs lang="zh-CN">
布局基础。

子元素根据 `start`、`center`、`end`、`space-between`、`space-around` 和 `space-evenly` 在父节点内进行排版。
</docs>

<docs lang="en-US">
Basic layout.

Child elements are aligned in the parent by `start`, `center`, `end`, `space-between`, `space-around`, and `space-evenly`.
</docs>

<template>
  <yc-divider title-placement="left">
    sub-element align left
  </yc-divider>
  <yc-row justify="start">
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    sub-element align center
  </yc-divider>
  <yc-row justify="center">
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    sub-element align right
  </yc-divider>
  <yc-row justify="end">
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    sub-element monospaced arrangement
  </yc-divider>
  <yc-row justify="space-between">
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    sub-element align full
  </yc-divider>
  <yc-row justify="space-around">
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
  </yc-row>

  <yc-divider title-placement="left">
    sub-element align evenly
  </yc-divider>
  <yc-row justify="space-evenly">
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
    <yc-col :span="4">
      col-4
    </yc-col>
  </yc-row>
</template>
