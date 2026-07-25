# Callback

## Description (en-US)

Callback with affixed state.

## Source

```vue
<template>
  <yc-affix :offset-top="120" @change="(affixed) => console.log(affixed)">
    <yc-button>
      120px to affix top
    </yc-button>
  </yc-affix>
</template>
```
