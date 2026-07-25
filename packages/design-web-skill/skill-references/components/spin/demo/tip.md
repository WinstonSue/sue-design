# Customized description

## Description (en-US)

Customize the description text.

## Source

```vue
<template>
  <yc-flex gap="middle" vertical>
    <yc-flex gap="middle">
      <yc-spin tip="Loading" size="small">
        <div style="padding: 50px;background: rgba(0, 0, 0, 0.05);border-radius: 4px;" />
      </yc-spin>
      <yc-spin tip="Loading">
        <div style="padding: 50px;background: rgba(0, 0, 0, 0.05);border-radius: 4px;" />
      </yc-spin>
      <yc-spin tip="Loading" size="large">
        <div style="padding: 50px;background: rgba(0, 0, 0, 0.05);border-radius: 4px;" />
      </yc-spin>
    </yc-flex>
    <yc-spin tip="Loading...">
      <yc-alert
        message="Alert message title"
        description="Further details about the context of this alert."
        type="info"
      />
    </yc-spin>
  </yc-flex>
</template>
```
