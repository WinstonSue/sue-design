<docs lang="zh-CN">
通过 `type` 语法糖，使用预设的按钮样式：主按钮、次按钮、虚线按钮、文本按钮和链接按钮。推荐主按钮在同一个操作区域最多出现一次。
</docs>

<docs lang="en-US">
Through the `type` syntactic sugar, use the preset button styles: `primary` buttons, `default` buttons, `dashed` buttons, `text` buttons, and `link` buttons.
</docs>

<template>
  <yc-flex gap="small" wrap>
    <yc-button type="primary">
      Primary Button
    </yc-button>
    <yc-button>Default Button</yc-button>
    <yc-button type="dashed">
      Dashed Button
    </yc-button>
    <yc-button type="text">
      Text Button
    </yc-button>
    <yc-button type="link">
      Link Button
    </yc-button>
  </yc-flex>
</template>
