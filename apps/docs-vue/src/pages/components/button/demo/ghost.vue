<docs lang="zh-CN">
幽灵按钮将按钮的内容反色，背景变为透明，常用在有色背景上。
</docs>

<docs lang="en-US">
The `ghost` property will make a button's background transparent, this is commonly used in colored background.
</docs>

<template>
  <sue-flex wrap gap="small" class="site-button-ghost-wrapper">
    <sue-button type="primary" ghost>
      Primary
    </sue-button>
    <sue-button ghost>
      Default
    </sue-button>
    <sue-button type="dashed" ghost>
      Dashed
    </sue-button>
    <sue-button type="primary" danger ghost>
      Danger
    </sue-button>
  </sue-flex>
</template>
