<docs lang="zh-CN">
在系统概览页面常常和栅格进行配合。
</docs>

<docs lang="en-US">
Cards usually cooperate with grid column layout in overview page.
</docs>

<template>
  <div class="w-full h-400px" style="background-color: rgb(240, 242, 245)">
    <sue-row :gutter="16">
      <sue-col :span="8">
        <sue-card title="Card title" variant="borderless">
          Card content
        </sue-card>
      </sue-col>
      <sue-col :span="8">
        <sue-card title="Card title" variant="borderless">
          Card content
        </sue-card>
      </sue-col>
      <sue-col :span="8">
        <sue-card title="Card title" variant="borderless">
          Card content
        </sue-card>
      </sue-col>
    </sue-row>
  </div>
</template>
