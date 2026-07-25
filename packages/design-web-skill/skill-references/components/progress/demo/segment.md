# Progress bar with success segment

## Description (en-US)

Show several parts of progress with different status.

## Source

```vue
<template>
  <yc-flex gap="small" vertical>
    <yc-tooltip title="3 done / 3 in progress / 4 to do">
      <yc-progress :percent="60" :success="{ percent: 30 }" />
    </yc-tooltip>
    <yc-flex gap="small" wrap>
      <yc-tooltip title="3 done / 3 in progress / 4 to do">
        <yc-progress type="circle" :percent="60" :success="{ percent: 30 }" />
      </yc-tooltip>
      <yc-tooltip title="3 done / 3 in progress / 4 to do">
        <yc-progress type="dashboard" :percent="60" :success="{ percent: 30 }" />
      </yc-tooltip>
    </yc-flex>
  </yc-flex>
</template>
```
