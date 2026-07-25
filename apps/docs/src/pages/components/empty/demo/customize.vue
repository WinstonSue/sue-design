<docs lang="zh-CN">
自定义描述与操作区域。
</docs>

<docs lang="en-US">
Customize description and extra content.
</docs>

<template>
  <yc-empty
    :styles="{ image: { height: '60px' } }"
    image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
  >
    <template #description>
      Customize <a href="#API">Description</a>
    </template>
    <yc-button type="primary">
      Create Now
    </yc-button>
  </yc-empty>
</template>
