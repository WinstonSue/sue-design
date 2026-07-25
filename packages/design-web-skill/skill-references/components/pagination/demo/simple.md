# Simple mode

## Description (en-US)

Simple mode.

## Source

```vue
<template>
  <yc-space direction="vertical" size="medium" style="width: 100%">
    <yc-pagination simple :default-current="2" :total="50" />
    <yc-pagination :simple="{ readOnly: true }" :default-current="2" :total="50" />
    <yc-pagination simple :default-current="2" :total="50" disabled />
  </yc-space>
</template>
```
