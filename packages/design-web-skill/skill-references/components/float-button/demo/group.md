# FloatButton Group

## Description (en-US)

When multiple buttons are used together, `<yc-float-button-group />` is recommended. By setting the `shape` property of FloatButton.Group, you can change the shape of group. The `shape` of the FloatButton.Group will override the `shape` of FloatButtons inside.

## Source

```vue
<script setup lang="ts">
import { QuestionCircleOutlined, SyncOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-float-button-group shape="circle" style="inset-inline-end: 24px;">
    <yc-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </yc-float-button>
    <yc-float-button />
    <yc-float-back-top :visibility-height="0" />
  </yc-float-button-group>
  <yc-float-button-group shape="square" style="inset-inline-end: 94px;">
    <yc-float-button>
      <template #icon>
        <QuestionCircleOutlined />
      </template>
    </yc-float-button>
    <yc-float-button />
    <yc-float-button>
      <template #icon>
        <SyncOutlined />
      </template>
    </yc-float-button>
    <yc-float-back-top :visibility-height="0" />
  </yc-float-button-group>
</template>
```
