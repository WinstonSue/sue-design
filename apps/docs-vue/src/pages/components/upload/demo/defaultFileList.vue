<docs lang="zh-CN">
使用 `defaultFileList` 设置已上传的内容。
</docs>

<docs lang="en-US">
Use `defaultFileList` for uploaded files when page init.
</docs>

<script setup lang="ts">
import { Upload as UploadIcon } from '@lucide/vue'
import type { UploadEmits, UploadFile } from '@w-sue/design-web-vue'

const defaultFileList: UploadFile[] = [
  {
    uid: '1',
    name: 'xxx.png',
    status: 'uploading',
    url: '/demo/placeholder.svg',
    percent: 33,
  },
  {
    uid: '2',
    name: 'yyy.png',
    status: 'done',
    url: '/demo/cover.svg',
  },
  {
    uid: '3',
    name: 'zzz.png',
    status: 'error',
    response: 'Server Error 500',
    url: '/demo/logo.svg',
  },
]

const handleChange: UploadEmits['change'] = ({ file, fileList }) => {
  if (file?.status !== 'uploading') {
    console.log(file, fileList)
  }
}
</script>

<template>
  <sue-upload
    action="/upload"
    :default-file-list="defaultFileList"
    @change="handleChange"
  >
    <sue-button>
      <template #icon>
        <UploadIcon  />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
