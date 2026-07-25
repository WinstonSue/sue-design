# Customize

## Description (en-US)

Customize description and extra content.

## Source

```vue
<template>
  <yc-empty
    :styles="{ image: { height: '60px' } }"
    image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
  >
    <template #description>
      Customize <a href="#API">Description</a>
    </template>
    <yc-button type="primary">
      Create Now
    </yc-button>
  </yc-empty>
</template>
```
