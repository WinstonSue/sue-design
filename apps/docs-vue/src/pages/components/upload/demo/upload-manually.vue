<docs lang="zh-CN">
`beforeUpload` 返回 `false` 后，手动上传文件。
</docs>

<docs lang="en-US">
Upload files manually after `beforeUpload` returns `false`.
</docs>

<script setup lang="ts">
import { Upload as UploadIcon } from '@lucide/vue'
import type { UploadFile, UploadProps } from '@w-sue/design-web-vue'

import { message } from '@w-sue/design-web-vue'
import { ref } from 'vue'

const fileList = ref<UploadFile[]>([])
const uploading = ref(false)

function handleUpload() {
  uploading.value = true
  new Promise((resolve) => {
    window.setTimeout(resolve, 240)
  })
    .then(() => {
      fileList.value = []
      message.success('upload successfully.')
    })
    .catch(() => {
      message.error('upload failed.')
    })
    .finally(() => {
      uploading.value = false
    })
}

const handleRemove: UploadProps['onRemove'] = (file) => {
  fileList.value = fileList.value.filter(item => item.uid !== file.uid)
}

const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  fileList.value = [...fileList.value, file]
  return false
}
</script>

<template>
  <sue-upload
    :before-upload="beforeUpload"
    :on-remove="handleRemove"
    :file-list="fileList"
  >
    <sue-button>
      <template #icon>
        <UploadIcon  />
      </template>
      Select File
    </sue-button>
  </sue-upload>
  <sue-button
    type="primary"
    :disabled="fileList.length === 0"
    :loading="uploading"
    style="margin-top: 16px"
    @click="handleUpload"
  >
    {{ uploading ? 'Uploading' : 'Start Upload' }}
  </sue-button>
</template>
