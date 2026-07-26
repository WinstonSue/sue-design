<docs lang="zh-CN">
通过 `type` 语法糖，使用预设的按钮样式：主按钮、次按钮、虚线按钮、文本按钮和链接按钮。推荐主按钮在同一个操作区域最多出现一次。
</docs>

<docs lang="en-US">
Through the `type` syntactic sugar, use the preset button styles: `primary` buttons, `default` buttons, `dashed` buttons, `text` buttons, and `link` buttons.
</docs>

<template>
  <sue-flex gap="small" wrap>
    <sue-button type="primary">
      Primary Button
    </sue-button>
    <sue-button>Default Button</sue-button>
    <sue-button type="dashed">
      Dashed Button
    </sue-button>
    <sue-button type="text">
      Text Button
    </sue-button>
    <sue-button type="link">
      Link Button
    </sue-button>
  </sue-flex>
</template>
