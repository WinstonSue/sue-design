# Stroke Linecap

## Description (en-US)

By setting `strokeLinecap="butt"`, you can change the linecaps from `round` to `butt`, see [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) for more information.

## Source

```vue
<template>
  <yc-flex vertical gap="small">
    <yc-progress stroke-linecap="butt" :percent="75" />
    <yc-flex wrap gap="small">
      <yc-progress stroke-linecap="butt" type="circle" :percent="75" />
      <yc-progress stroke-linecap="butt" type="dashboard" :percent="75" />
    </yc-flex>
  </yc-flex>
</template>
```
