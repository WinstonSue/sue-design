<docs lang="zh-CN">
使用 `okText` 和 `cancelText` 自定义按钮文字。
</docs>

<docs lang="en-US">
Set `okText` and `cancelText` props to customize the button's labels.
</docs>

<template>
  <sue-popconfirm
    title="Delete the task"
    description="Are you sure to delete this task?"
    ok-text="Yes"
    cancel-text="No"
  >
    <sue-button danger>
      Delete
    </sue-button>
  </sue-popconfirm>
</template>
