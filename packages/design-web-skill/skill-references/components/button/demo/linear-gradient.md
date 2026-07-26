# Gradient Button

## Description (en-US)

You can add custom styles by setting `button.classes` in ConfigProvider. This example shows how to add a gradient effect to buttons.

## Source

```vue
<script setup lang="ts">
import { AntDesignOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-config-provider
    :button="{
      classes: {
        root: 'linear-gradient-button',
      },
    }"
  >
    <yc-space>
      <yc-button type="primary" size="large">
        <template #icon>
          <AntDesignOutlined />
        </template>
        Gradient Button
      </yc-button>
      <yc-button size="large">
        Button
      </yc-button>
    </yc-space>
  </yc-config-provider>
</template>

<style>
.linear-gradient-button.yc-btn-primary:not([disabled]):not(.yc-btn-dangerous) {
  position: relative;
}

.linear-gradient-button.yc-btn-primary:not([disabled]):not(.yc-btn-dangerous) > span {
  position: relative;
}

.linear-gradient-button.yc-btn-primary:not([disabled]):not(.yc-btn-dangerous)::before {
  content: '';
  background: linear-gradient(135deg, #6253e1, #04befe);
  position: absolute;
  inset: -1px;
  opacity: 1;
  transition: all 0.3s;
  border-radius: inherit;
}

.linear-gradient-button.yc-btn-primary:not([disabled]):not(.yc-btn-dangerous):hover::before {
  opacity: 0;
}
</style>
```
