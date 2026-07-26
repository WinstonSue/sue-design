<docs lang="zh-CN">
可以在右上角自定义操作项。
</docs>

<docs lang="en-US">
Custom action.
</docs>

<template>
  <sue-alert
    title="Success Tips"
    type="success"
    show-icon
    closable
  >
    <template #action>
      <sue-button type="text" size="small">
        UNDO
      </sue-button>
    </template>
  </sue-alert>
  <br>
  <sue-alert
    title="Error Text"
    show-icon
    description="Error Description Error Description Error Description Error Description"
    type="error"
  >
    <template #action>
      <sue-button size="small" danger>
        Detail
      </sue-button>
    </template>
  </sue-alert>
  <br>
  <sue-alert
    title="Warning Text"
    type="warning"
    closable
  >
    <template #action>
      <sue-space>
        <sue-button size="small" type="text">
          Done
        </sue-button>
      </sue-space>
    </template>
  </sue-alert>
  <br>
  <sue-alert
    title="Info Text"
    description="Info Description Info Description Info Description Info Description"
    type="info"
    closable
  >
    <template #action>
      <sue-space direction="vertical">
        <sue-button size="small" type="primary">
          Accept
        </sue-button>
        <sue-button size="small" danger ghost>
          Decline
        </sue-button>
      </sue-space>
    </template>
  </sue-alert>
</template>
