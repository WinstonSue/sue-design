<docs lang="zh-CN">
线框化样式。
</docs>

<docs lang="en-US">
Wireframe style.
</docs>

<template>
  <sue-config-provider :theme="{ token: { wireframe: true } }">
    <sue-space direction="vertical" size="medium" style="width: 100%">
      <sue-pagination show-size-changer :default-current="3" :total="500" />
      <sue-pagination show-size-changer :default-current="3" :total="500" disabled />
      <sue-pagination size="small" :default-current="50" :total="500" />
      <sue-pagination size="small" :default-current="50" :total="500" disabled />
    </sue-space>
  </sue-config-provider>
</template>
