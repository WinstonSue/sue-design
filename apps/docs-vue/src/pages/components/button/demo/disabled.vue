<docs lang="zh-CN">
添加 `disabled` 属性即可让按钮处于不可用状态，同时按钮样式也会改变。
</docs>

<docs lang="en-US">
To mark a button as disabled, add the `disabled` property to the `Button`.
</docs>

<template>
  <yc-flex gap="small" align="flex-start" vertical>
    <yc-flex gap="small">
      <yc-button type="primary">
        Primary
      </yc-button>
      <yc-button type="primary" disabled>
        Primary(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button>Default</yc-button>
      <yc-button disabled>
        Default(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button type="dashed">
        Dashed
      </yc-button>
      <yc-button type="dashed" disabled>
        Dashed(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button type="text">
        Text
      </yc-button>
      <yc-button type="text" disabled>
        Text(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button type="link">
        Link
      </yc-button>
      <yc-button type="link" disabled>
        Link(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button type="primary" href="https://antdv-next.com/index-cn">
        Href Primary
      </yc-button>
      <yc-button type="primary" href="https://antdv-next.com/index-cn" disabled>
        Href Primary(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button danger>
        Danger Default
      </yc-button>
      <yc-button danger disabled>
        Danger Default(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button danger type="text">
        Danger Text
      </yc-button>
      <yc-button danger type="text" disabled>
        Danger Text(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small">
      <yc-button type="link" danger>
        Danger Link
      </yc-button>
      <yc-button type="link" danger disabled>
        Danger Link(disabled)
      </yc-button>
    </yc-flex>
    <yc-flex gap="small" class="site-button-ghost-wrapper">
      <yc-button ghost>
        Ghost
      </yc-button>
      <yc-button ghost disabled>
        Ghost(disabled)
      </yc-button>
    </yc-flex>
  </yc-flex>
</template>
