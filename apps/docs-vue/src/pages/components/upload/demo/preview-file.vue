<docs lang="zh-CN">
自定义本地预览，用于处理非图片格式文件（例如视频文件）。
</docs>

<docs lang="en-US">
Customize local preview. Can handle with non-image format files such as video.
</docs>

<script setup lang="ts">
import type { UploadProps } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'

const previewFile: UploadProps['previewFile'] = (file) => {
  console.log('Your upload file:', file)
  return fetch('https://next.json-generator.com/api/json/get/4ytyBoLK8', {
    method: 'POST',
    body: file as BodyInit,
  })
    .then(res => res.json())
    .then(({ thumbnail }) => thumbnail)
}
</script>

<template>
  <sue-upload
    action="//jsonplaceholder.typicode.com/posts/"
    list-type="picture"
    :preview-file="previewFile"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
