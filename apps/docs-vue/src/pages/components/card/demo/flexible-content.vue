<docs lang="zh-CN">
可以利用 `yc-card-meta` 支持更灵活的内容。
</docs>

<docs lang="en-US">
You can use `yc-card-meta` to support more flexible content.
</docs>

<template>
  <yc-card hoverable style="width: 240px">
    <template #cover>
      <img
        draggable="false"
        alt="example"
        src="https://os.alipayobjects.com/rmsportal/QBnOOoLaAfKPirc.png"
      >
    </template>
    <yc-card-meta title="Europe Street beat" description="www.instagram.com" />
  </yc-card>
</template>
