<docs lang="zh-CN">
通过设定 `strokeLinecap="butt"` 可以将进度条边缘的形状从闭合的圆形的圆弧调整为断口，详见 [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap)。
</docs>

<docs lang="en-US">
By setting `strokeLinecap="butt"`, you can change the linecaps from `round` to `butt`, see [stroke-linecap](https://developer.mozilla.org/docs/Web/SVG/Attribute/stroke-linecap) for more information.
</docs>

<template>
  <yc-flex vertical gap="small">
    <yc-progress stroke-linecap="butt" :percent="75" />
    <yc-flex wrap gap="small">
      <yc-progress stroke-linecap="butt" type="circle" :percent="75" />
      <yc-progress stroke-linecap="butt" type="dashboard" :percent="75" />
    </yc-flex>
  </yc-flex>
</template>
