# Inner card

## Description (en-US)

It can be placed inside the ordinary card to display the information of the multilevel structure.

## Source

```vue
<template>
  <yc-card title="Card title">
    <yc-card type="inner" title="Inner Card title">
      <template #extra>
        <a href="#">More</a>
      </template>
      Inner Card content
    </yc-card>
    <yc-card style="margin-top: 16px" type="inner" title="Inner Card title">
      <template #extra>
        <a href="#">More</a>
      </template>
      Inner Card content
    </yc-card>
  </yc-card>
</template>
```
