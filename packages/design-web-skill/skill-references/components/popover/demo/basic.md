# Basic

## Description (en-US)

The most basic example. The size of the floating layer depends on the contents region.

## Source

```vue
<template>
  <yc-popover title="Title">
    <template #content>
      <div>
        <p>Content</p>
        <p>Content</p>
      </div>
    </template>
    <yc-button type="primary">
      Hover me
    </yc-button>
  </yc-popover>
</template>

<style scoped>
:global(.yc-popover-content p) {
  margin: 0;
}
</style>
```
