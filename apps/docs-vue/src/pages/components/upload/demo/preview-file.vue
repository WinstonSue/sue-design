<docs lang="zh-CN">
自定义本地预览，用于处理非图片格式文件（例如视频文件）。
</docs>

<docs lang="en-US">
Customize local preview. Can handle with non-image format files such as video.
</docs>

<script setup lang="ts">
import { Upload as UploadIcon } from '@lucide/vue'
import type { UploadProps } from '@w-sue/design-web-vue'

const previewFile: UploadProps['previewFile'] = (file) => {
  console.log('Your upload file:', file)
  return Promise.resolve('/demo/placeholder.svg')
}
</script>

<template>
  <sue-upload
    action="/upload"
    list-type="picture"
    :preview-file="previewFile"
  >
    <sue-button>
      <template #icon>
        <UploadIcon  />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
