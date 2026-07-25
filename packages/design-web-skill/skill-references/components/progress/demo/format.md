# Custom text format

## Description (en-US)

You can set a custom text by setting the `format` prop.

## Source

```vue
<template>
  <yc-flex gap="small" wrap>
    <yc-progress type="circle" :percent="75" :format="percent => `${percent} Days`" />
    <yc-progress type="circle" :percent="100" :format="() => 'Done'" />
  </yc-flex>
</template>
```
