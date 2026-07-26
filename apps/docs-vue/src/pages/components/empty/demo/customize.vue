<docs lang="zh-CN">
自定义描述与操作区域。
</docs>

<docs lang="en-US">
Customize description and extra content.
</docs>

<template>
  <sue-empty
    :styles="{ image: { height: '60px' } }"
    image="https://gw.alipayobjects.com/zos/antfincdn/ZHrcdLPrvN/empty.svg"
  >
    <template #description>
      Customize <a href="#API">Description</a>
    </template>
    <sue-button type="primary">
      Create Now
    </sue-button>
  </sue-empty>
</template>
