# Ghost Button

## Description (en-US)

The `ghost` property will make a button's background transparent, this is commonly used in colored background.

## Source

```vue
<template>
  <yc-flex wrap gap="small" class="site-button-ghost-wrapper">
    <yc-button type="primary" ghost>
      Primary
    </yc-button>
    <yc-button ghost>
      Default
    </yc-button>
    <yc-button type="dashed" ghost>
      Dashed
    </yc-button>
    <yc-button type="primary" danger ghost>
      Danger
    </yc-button>
  </yc-flex>
</template>
```
