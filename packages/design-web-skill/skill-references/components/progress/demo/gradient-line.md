# Custom line gradient

## Description (en-US)

Gradient encapsulation, `circle` and `dashboard` will ignore `strokeLinecap` when setting gradient.

## Source

```vue
<script setup lang="ts">
const twoColors = {
  '0%': '#108ee9',
  '100%': '#87d068',
}

const conicColors = {
  '0%': '#87d068',
  '50%': '#ffe58f',
  '100%': '#ffccc7',
}
</script>

<template>
  <yc-flex vertical gap="middle">
    <yc-progress :percent="99.9" :stroke-color="twoColors" />
    <yc-progress :percent="50" status="active" :stroke-color="{ from: '#108ee9', to: '#87d068' }" />
    <yc-flex gap="small" wrap>
      <yc-progress type="circle" :percent="90" :stroke-color="twoColors" />
      <yc-progress type="circle" :percent="100" :stroke-color="twoColors" />
      <yc-progress type="circle" :percent="93" :stroke-color="conicColors" />
    </yc-flex>
    <yc-flex gap="small" wrap>
      <yc-progress type="dashboard" :percent="90" :stroke-color="twoColors" />
      <yc-progress type="dashboard" :percent="100" :stroke-color="twoColors" />
      <yc-progress type="dashboard" :percent="93" :stroke-color="conicColors" />
    </yc-flex>
  </yc-flex>
</template>
```
