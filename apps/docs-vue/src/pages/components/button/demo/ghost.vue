<docs lang="zh-CN">
幽灵按钮将按钮的内容反色，背景变为透明，常用在有色背景上。
</docs>

<docs lang="en-US">
The `ghost` property will make a button's background transparent, this is commonly used in colored background.
</docs>

<template>
  <yc-flex wrap gap="small" class="site-button-ghost-wrapper">
    <yc-button type="primary" ghost>
      Primary
    </yc-button>
    <yc-button ghost>
      Default
    </yc-button>
    <yc-button type="dashed" ghost>
      Dashed
    </yc-button>
    <yc-button type="primary" danger ghost>
      Danger
    </yc-button>
  </yc-flex>
</template>
