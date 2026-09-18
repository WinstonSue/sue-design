<docs lang="zh-CN">
Disabled Style Debug.
</docs>

<docs lang="en-US">
Disabled Style Debug.
</docs>

<script setup lang="ts">
import { Inbox, Plus, Upload as UploadIcon } from '@lucide/vue'
import type { UploadFile } from '@sue/design-web-vue'

const fileList: UploadFile[] = [
  {
    uid: '-1',
    name: 'image.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-2',
    name: 'image.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-xxx',
    percent: 50,
    name: 'image.png',
    status: 'uploading',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-5',
    name: 'image.png',
    status: 'error',
  },
]
</script>

<template>
  <sue-space direction="vertical">
    <sue-upload disabled>
      Click Text to Upload
    </sue-upload>
    <sue-upload disabled>
      <sue-button>
        <template #icon>
          <UploadIcon  />
        </template>
        Click to Upload
      </sue-button>
    </sue-upload>
    <sue-upload name="avatar" list-type="picture-card" :file-list="fileList" disabled>
      <button
        style="color: inherit; cursor: inherit; border: 0; background: none"
        type="button"
      >
        <Plus  />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </sue-upload>
    <sue-upload name="avatar" list-type="picture-circle" :file-list="fileList" disabled>
      <button
        style="color: inherit; cursor: inherit; border: 0; background: none"
        type="button"
      >
        <Plus  />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </sue-upload>
    <sue-upload-dragger disabled>
      <p class="ant-upload-drag-icon">
        <Inbox  />
      </p>
      <p class="ant-upload-text">
        Click or drag file to this area to upload
      </p>
      <p class="ant-upload-hint">
        Support for a single or bulk upload. Strictly prohibited from uploading company data or
        other banned files.
      </p>
    </sue-upload-dragger>
  </sue-space>
</template>
