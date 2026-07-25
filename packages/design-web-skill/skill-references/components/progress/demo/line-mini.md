# Mini size progress bar

## Description (en-US)

Appropriate for a narrow area.

## Source

```vue
<template>
  <yc-flex vertical gap="small" style="width: 180px">
    <yc-progress :percent="30" size="small" />
    <yc-progress :percent="50" size="small" status="active" />
    <yc-progress :percent="70" size="small" status="exception" />
    <yc-progress :percent="100" size="small" />
  </yc-flex>
</template>
```
