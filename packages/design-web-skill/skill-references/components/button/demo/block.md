# Block Button

## Description (en-US)

The `block` property will make a button fit to its parent width.

## Source

```vue
<template>
  <yc-flex vertical gap="small" style="width: 100%">
    <yc-button type="primary" block>
      Primary
    </yc-button>
    <yc-button block>
      Default
    </yc-button>
    <yc-button type="dashed" block>
      Dashed
    </yc-button>
    <yc-button disabled block>
      disabled
    </yc-button>
    <yc-button type="text" block>
      text
    </yc-button>
    <yc-button type="link" block>
      Link
    </yc-button>
  </yc-flex>
</template>
```
