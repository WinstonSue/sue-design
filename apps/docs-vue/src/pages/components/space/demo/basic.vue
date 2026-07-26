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
  <sue-space>
    Space
    <sue-button type="primary">
      Button
    </sue-button>
    <sue-upload>
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Click to Upload
      </sue-button>
    </sue-upload>

    <sue-popconfirm title="Are you sure delete this task?" ok-text="Yes" cancel-text="No">
      <sue-button>
        Confirm
      </sue-button>
    </sue-popconfirm>
  </sue-space>
</template>
