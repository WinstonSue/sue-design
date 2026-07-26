<docs lang="zh-CN">
复制文件后，在页面任意位置粘贴即可完成上传。
</docs>

<docs lang="en-US">
Copy the file and paste it anywhere on the page to upload.
</docs>

<script setup lang="ts">
import type { UploadEmits } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'

const handleChange: UploadEmits['change'] = (info) => {
  if (info.file?.status !== 'uploading') {
    console.log(info.file, info.fileList)
  }
  if (info.file?.status === 'done') {
    message.success(`${info.file.name} file uploaded successfully`)
  }
  else if (info.file?.status === 'error') {
    message.error(`${info.file.name} file upload failed.`)
  }
}
</script>

<template>
  <sue-upload
    name="file"
    pastable
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    :headers="{
      authorization: 'authorization-text',
    }"
    @change="handleChange"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Paste or click to upload
    </sue-button>
  </sue-upload>
</template>
