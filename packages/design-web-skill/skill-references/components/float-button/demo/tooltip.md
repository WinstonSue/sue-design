# FloatButton with tooltip

## Description (en-US)

Setting the `tooltip` property shows the FloatButton with a tooltip.

## Source

```vue
<template>
  <yc-float-button
    style="inset-block-end: 108px;"
    :tooltip="{
      title: 'Since 5.25.0+',
      color: 'blue',
      placement: 'top',
    }"
  />
  <yc-float-button>
    <template #tooltip>
      <div>Documents</div>
    </template>
  </yc-float-button>
</template>
```
