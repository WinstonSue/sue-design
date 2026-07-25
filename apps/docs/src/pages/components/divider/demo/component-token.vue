<docs lang="zh-CN">
通过配置 `ConfigProvider` 的 `theme` 属性来自定义分割线组件的 Token。
</docs>

<docs lang="en-US">
Customize the component token of Divider by `theme` property of `ConfigProvider`.
</docs>

<template>
  <yc-config-provider
    :theme="{
      token: {
        margin: 24,
        marginLG: 48,
        lineWidth: 5,
        colorSplit: '#1677ff',
      },
      components: {
        Divider: {
          verticalMarginInline: 16,
          textPaddingInline: 16,
          orientationMargin: 0.2,
        },
      },
    }"
  >
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
      probare, quae sunt a te dicta? Refert tamen, quo modo.
    </p>
    <yc-divider>Text</yc-divider>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
      probare, quae sunt a te dicta? Refert tamen, quo modo.
    </p>
    <yc-divider title-placement="left">
      Left Text
    </yc-divider>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
      probare, quae sunt a te dicta? Refert tamen, quo modo.
    </p>
    <yc-divider title-placement="right">
      Right Text
    </yc-divider>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
      probare, quae sunt a te dicta? Refert tamen, quo modo.
    </p>
    <yc-divider title-placement="left" :styles="{ content: { margin: '0px' } }">
      Left Text margin with 0
    </yc-divider>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
      probare, quae sunt a te dicta? Refert tamen, quo modo.
    </p>
    <yc-divider title-placement="right" :styles="{ content: { margin: '50px' } }">
      Right Text margin with 50px
    </yc-divider>
    <p>
      Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed nonne merninisti licere mihi ista
      probare, quae sunt a te dicta? Refert tamen, quo modo.
    </p>
  </yc-config-provider>
</template>
