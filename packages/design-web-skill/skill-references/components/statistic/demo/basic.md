# Basic

## Description (en-US)

Simplest Usage.

## Source

```vue
<template>
  <yc-row :gutter="16">
    <yc-col :span="12">
      <yc-statistic title="Active Users" :value="112893" />
    </yc-col>
    <yc-col :span="12">
      <yc-statistic title="Account Balance (CNY)" :value="112893" :precision="2" />
      <yc-button style="margin: 16px" type="primary">
        Recharge
      </yc-button>
    </yc-col>
    <yc-col :span="12">
      <yc-statistic title="Active Users" :value="112893" loading />
    </yc-col>
  </yc-row>
</template>
```
