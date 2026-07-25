# Mini size circular progress bar

## Description (en-US)

A smaller circular progress bar.

## Source

```vue
<template>
  <yc-flex wrap gap="small">
    <yc-progress type="circle" :percent="30" :size="80" />
    <yc-progress type="circle" :percent="70" status="exception" :size="80" />
    <yc-progress type="circle" :percent="100" :size="80" />
  </yc-flex>
</template>
```
