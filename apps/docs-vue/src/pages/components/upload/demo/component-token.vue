<docs lang="zh-CN">
Component Token Debug.
</docs>

<docs lang="en-US">
Component Token Debug.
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
  if (file.status !== 'uploading') {
    console.log(file, fileList)
  }
}
</script>

<template>
  <sue-config-provider
    :theme="{
      components: {
        Upload: {
          actionsColor: 'yellow',
        },
      },
    }"
  >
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
  </sue-config-provider>
</template>
