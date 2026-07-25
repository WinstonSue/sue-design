# Basic Grid

## Description (en-US)

From the stack to the horizontal arrangement.

Create a basic grid using a single set of `Row` and `Col`. All `Col` must be placed inside a `Row`.

## Source

```vue
<template>
  <yc-row>
    <yc-col :span="24">
      col
    </yc-col>
  </yc-row>

  <yc-row>
    <yc-col :span="12">
      col-12
    </yc-col>
    <yc-col :span="12">
      col-12
    </yc-col>
  </yc-row>
  <yc-row>
    <yc-col :span="8">
      col-8
    </yc-col>
    <yc-col :span="8">
      col-8
    </yc-col>
    <yc-col :span="8">
      col-8
    </yc-col>
  </yc-row>
  <yc-row>
    <yc-col :span="6">
      col-6
    </yc-col>
    <yc-col :span="6">
      col-6
    </yc-col>
    <yc-col :span="6">
      col-6
    </yc-col>
    <yc-col :span="6">
      col-6
    </yc-col>
  </yc-row>
</template>
```
