<docs lang="zh-CN">
可以在右上角自定义操作项。
</docs>

<docs lang="en-US">
Custom action.
</docs>

<template>
  <yc-alert
    title="Success Tips"
    type="success"
    show-icon
    closable
  >
    <template #action>
      <yc-button type="text" size="small">
        UNDO
      </yc-button>
    </template>
  </yc-alert>
  <br>
  <yc-alert
    title="Error Text"
    show-icon
    description="Error Description Error Description Error Description Error Description"
    type="error"
  >
    <template #action>
      <yc-button size="small" danger>
        Detail
      </yc-button>
    </template>
  </yc-alert>
  <br>
  <yc-alert
    title="Warning Text"
    type="warning"
    closable
  >
    <template #action>
      <yc-space>
        <yc-button size="small" type="text">
          Done
        </yc-button>
      </yc-space>
    </template>
  </yc-alert>
  <br>
  <yc-alert
    title="Info Text"
    description="Info Description Info Description Info Description Info Description"
    type="info"
    closable
  >
    <template #action>
      <yc-space direction="vertical">
        <yc-button size="small" type="primary">
          Accept
        </yc-button>
        <yc-button size="small" danger ghost>
          Decline
        </yc-button>
      </yc-space>
    </template>
  </yc-alert>
</template>
