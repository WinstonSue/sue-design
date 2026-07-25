# Typesetting

## Description (en-US)

Basic layout.

Child elements are aligned in the parent by `start`, `center`, `end`, `space-between`, `space-around`, and `space-evenly`.

## Source

```vue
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
```
