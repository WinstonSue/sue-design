# Circular progress bar

## Description (en-US)

A circular progress bar.

## Source

```vue
<template>
  <yc-flex gap="small" wrap>
    <yc-progress type="circle" :percent="75" />
    <yc-progress type="circle" :percent="70" status="exception" />
    <yc-progress type="circle" :percent="100" />
  </yc-flex>
</template>
```
