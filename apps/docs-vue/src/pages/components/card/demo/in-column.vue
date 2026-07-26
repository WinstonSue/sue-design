<docs lang="zh-CN">
在系统概览页面常常和栅格进行配合。
</docs>

<docs lang="en-US">
Cards usually cooperate with grid column layout in overview page.
</docs>

<template>
  <div class="w-full h-400px" style="background-color: rgb(240, 242, 245)">
    <yc-row :gutter="16">
      <yc-col :span="8">
        <yc-card title="Card title" variant="borderless">
          Card content
        </yc-card>
      </yc-col>
      <yc-col :span="8">
        <yc-card title="Card title" variant="borderless">
          Card content
        </yc-card>
      </yc-col>
      <yc-col :span="8">
        <yc-card title="Card title" variant="borderless">
          Card content
        </yc-card>
      </yc-col>
    </yc-row>
  </div>
</template>
