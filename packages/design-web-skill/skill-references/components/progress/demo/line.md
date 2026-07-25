# Progress bar

## Description (en-US)

A standard progress bar.

## Source

```vue
<template>
  <yc-flex gap="small" vertical>
    <yc-progress :percent="30" />
    <yc-progress :percent="50" status="active" />
    <yc-progress :percent="70" status="exception" />
    <yc-progress :percent="100" />
    <yc-progress :percent="50" :show-info="false" />
  </yc-flex>
</template>
```
