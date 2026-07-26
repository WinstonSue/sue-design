<docs lang="zh-CN">
相邻组件水平间距。
</docs>

<docs lang="en-US">
Horizontal spacing between adjacent components.
</docs>

<script setup lang="ts">
import { UploadOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space>
    Space
    <yc-button type="primary">
      Button
    </yc-button>
    <yc-upload>
      <yc-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Click to Upload
      </yc-button>
    </yc-upload>

    <yc-popconfirm title="Are you sure delete this task?" ok-text="Yes" cancel-text="No">
      <yc-button>
        Confirm
      </yc-button>
    </yc-popconfirm>
  </yc-space>
</template>
