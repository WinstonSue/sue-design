<docs lang="zh-CN">
可以放在普通卡片内部，展示多层级结构的信息。
</docs>

<docs lang="en-US">
It can be placed inside the ordinary card to display the information of the multilevel structure.
</docs>

<template>
  <sue-card title="Card title">
    <sue-card type="inner" title="Inner Card title">
      <template #extra>
        <a href="#">More</a>
      </template>
      Inner Card content
    </sue-card>
    <sue-card style="margin-top: 16px" type="inner" title="Inner Card title">
      <template #extra>
        <a href="#">More</a>
      </template>
      Inner Card content
    </sue-card>
  </sue-card>
</template>
