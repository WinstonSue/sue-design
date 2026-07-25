<docs lang="zh-CN">
线框化样式。
</docs>

<docs lang="en-US">
Wireframe style.
</docs>

<template>
  <yc-config-provider :theme="{ token: { wireframe: true } }">
    <yc-space direction="vertical" size="medium" style="width: 100%">
      <yc-pagination show-size-changer :default-current="3" :total="500" />
      <yc-pagination show-size-changer :default-current="3" :total="500" disabled />
      <yc-pagination size="small" :default-current="50" :total="500" />
      <yc-pagination size="small" :default-current="50" :total="500" disabled />
    </yc-space>
  </yc-config-provider>
</template>
