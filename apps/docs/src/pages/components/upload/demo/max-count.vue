<docs lang="zh-CN">
通过 `maxCount` 限制上传数量。当为 `1` 时，始终用最新上传的代替当前。
</docs>

<docs lang="en-US">
Limit files with `maxCount`. Will replace current one when `maxCount` is `1`.
</docs>

<script setup lang="ts">
import { UploadOutlined } from '@sue/design-web-vue'
</script>

<template>
  <yc-space direction="vertical" style="width: 100%" size="large">
    <yc-upload
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      list-type="picture"
      :max-count="1"
    >
      <yc-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload (Max: 1)
      </yc-button>
    </yc-upload>
    <yc-upload
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      list-type="picture"
      :max-count="3"
      multiple
    >
      <yc-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload (Max: 3)
      </yc-button>
    </yc-upload>
  </yc-space>
</template>
