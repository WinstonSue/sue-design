# Upload

## 何时使用 {#when-to-use}

上传是将信息（网页、文字、图片、视频等）通过网页或者上传工具发布到远程服务器上的过程。

- 当需要上传一个或一些文件时。
- 当需要展现上传的进度时。
- 当需要使用拖拽交互时。

## 代码演示 {#examples}

### 点击上传
经典款式，用户点击按钮弹出文件选择框。
```vue
<script setup lang="ts">
import type { UploadEmits } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { ref } from 'vue'

const fileList = ref([])
const onChange: UploadEmits['change'] = (info) => {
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
    v-model:file-list="fileList"
    name="file"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    :headers="{
      authorization: 'authorization-text',
    }"
    @change="onChange"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Click to Upload
    </sue-button>
  </sue-upload>
</template>
```
### 用户头像
点击上传用户头像，并使用 `beforeUpload` 限制用户上传的图片格式和大小。

> `beforeUpload` 的返回值可以是一个 Promise 以支持异步处理，如服务端校验等：[示例](https://upload-react-component.vercel.app/demo/before-upload#beforeupload)。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadProps } from '@sue/design-web-vue'
import { LoadingOutlined, PlusOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { ref } from 'vue'

type FileType = Parameters<NonNullable<UploadProps['beforeUpload']>>[0]

const loading = ref(false)
const imageUrl = ref('')

function getBase64(img: FileType) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(img)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  const isJpgOrPng = file.type === 'image/jpeg' || file.type === 'image/png'
  if (!isJpgOrPng) {
    message.error('You can only upload JPG/PNG file!')
  }
  const isLt2M = file.size / 1024 / 1024 < 2
  if (!isLt2M) {
    message.error('Image must smaller than 2MB!')
  }
  return isJpgOrPng && isLt2M
}

const handleChange: UploadEmits['change'] = async (info) => {
  if (info.file?.status === 'uploading') {
    loading.value = true
    return
  }
  if (info.file?.status === 'done') {
    try {
      if (info.file.originFileObj) {
        imageUrl.value = await getBase64(info.file.originFileObj as FileType)
      }
    }
    finally {
      loading.value = false
    }
  }
  else {
    loading.value = false
  }
}
</script>

<template>
  <sue-flex gap="middle" wrap>
    <sue-upload
      name="avatar"
      list-type="picture-card"
      class="avatar-uploader"
      :show-upload-list="false"
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      :before-upload="beforeUpload"
      @change="handleChange"
    >
      <img
        v-if="imageUrl"
        :src="imageUrl"
        alt="avatar"
        :draggable="false"
        style="width: 100%"
      >
      <button v-else style="border: 0; background: none" type="button">
        <LoadingOutlined v-if="loading" />
        <PlusOutlined v-else />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </sue-upload>

    <sue-upload
      name="avatar"
      list-type="picture-circle"
      class="avatar-uploader"
      :show-upload-list="false"
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      :before-upload="beforeUpload"
      @change="handleChange"
    >
      <img
        v-if="imageUrl"
        :src="imageUrl"
        alt="avatar"
        :draggable="false"
        style="width: 100%"
      >
      <button v-else style="border: 0; background: none" type="button">
        <LoadingOutlined v-if="loading" />
        <PlusOutlined v-else />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </sue-upload>
  </sue-flex>
</template>
```
### 已上传的文件列表
使用 `defaultFileList` 设置已上传的内容。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'

const defaultFileList: UploadFile[] = [
  {
    uid: '1',
    name: 'xxx.png',
    status: 'uploading',
    url: 'http://www.baidu.com/xxx.png',
    percent: 33,
  },
  {
    uid: '2',
    name: 'yyy.png',
    status: 'done',
    url: 'http://www.baidu.com/yyy.png',
  },
  {
    uid: '3',
    name: 'zzz.png',
    status: 'error',
    response: 'Server Error 500',
    url: 'http://www.baidu.com/zzz.png',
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
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    :default-file-list="defaultFileList"
    @change="handleChange"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
```
### 照片墙
用户可以上传图片并在列表中显示缩略图。当上传照片数到达限制后，上传按钮消失。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import { PlusOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

type FileType = Parameters<NonNullable<UploadProps['beforeUpload']>>[0]

const previewOpen = ref(false)
const previewImage = ref('')
const fileList = ref<UploadFile[]>([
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
    uid: '-3',
    name: 'image.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-4',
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
])

function getBase64(file: FileType) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

async function handlePreview(file: UploadFile) {
  if (!file.url && !file.preview && file.originFileObj) {
    file.preview = await getBase64(file.originFileObj as FileType)
  }
  previewImage.value = (file.url || (file.preview as string)) ?? ''
  previewOpen.value = true
}

const handleChange: UploadEmits['change'] = ({ fileList: newFileList }) => {
  fileList.value = newFileList
}

function handlePreviewOpenChange(visible: boolean) {
  previewOpen.value = visible
}

function handleAfterOpenChange(visible: boolean) {
  if (!visible) {
    previewImage.value = ''
  }
}
</script>

<template>
  <sue-upload
    v-model:file-list="fileList"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    list-type="picture-card"
    @preview="handlePreview"
    @change="handleChange"
  >
    <template v-if="fileList.length < 8">
      <button style="border: 0; background: none" type="button">
        <PlusOutlined />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </template>
  </sue-upload>
  <sue-image
    v-if="previewImage"
    :styles="{ root: { display: 'none' } }"
    :preview="{
      open: previewOpen,
      onOpenChange: handlePreviewOpenChange,
      afterOpenChange: handleAfterOpenChange,
    }"
    :src="previewImage"
  />
</template>
```
### 圆形照片墙
图片卡的替代显示。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import { PlusOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

type FileType = Parameters<NonNullable<UploadProps['beforeUpload']>>[0]

const previewOpen = ref(false)
const previewImage = ref('')
const fileList = ref<UploadFile[]>([
  {
    uid: '-1',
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
])

function getBase64(file: FileType) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

async function handlePreview(file: UploadFile) {
  console.log('file', file)
  if (!file.url && !file.preview && file.originFileObj) {
    file.preview = await getBase64(file.originFileObj as FileType)
  }
  previewImage.value = (file.url || (file.preview as string)) ?? ''
  previewOpen.value = true
}

const handleChange: UploadEmits['change'] = ({ fileList: newFileList }) => {
  fileList.value = newFileList
}

function handlePreviewOpenChange(visible: boolean) {
  previewOpen.value = visible
}

function handleAfterOpenChange(visible: boolean) {
  if (!visible) {
    previewImage.value = ''
  }
}
</script>

<template>
  <sue-upload
    v-model:file-list="fileList"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    list-type="picture-circle"
    @preview="handlePreview"
    @change="handleChange"
  >
    <template v-if="fileList.length < 8">
      <button style="border: 0; background: none" type="button">
        <PlusOutlined />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </template>
  </sue-upload>
  <sue-image
    v-if="previewImage"
    :styles="{ root: { display: 'none' } }"
    :preview="{
      open: previewOpen,
      onOpenChange: handlePreviewOpenChange,
      afterOpenChange: handleAfterOpenChange,
    }"
    :src="previewImage"
  />
</template>
```
### 完全控制的上传列表
使用 `fileList` 对列表进行完全控制，可以实现各种自定义功能，以下演示二种情况：

1. 上传列表数量的限制。

2. 读取远程路径并显示链接。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const fileList = ref<UploadFile[]>([
  {
    uid: '-1',
    name: 'xxx.png',
    status: 'done',
    url: 'http://www.baidu.com/xxx.png',
  },
])

const handleChange: UploadEmits['change'] = (info) => {
  let newFileList = [...info.fileList]

  newFileList = newFileList.slice(-2)

  newFileList = newFileList.map((file) => {
    if (file.response && typeof file.response === 'object' && 'url' in file.response) {
      file.url = (file.response as { url?: string }).url
    }
    return file
  })

  fileList.value = newFileList
}
</script>

<template>
  <sue-upload
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    multiple
    :file-list="fileList"
    @change="handleChange"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
```
### 拖拽上传
把文件拖入指定区域，完成上传，同样支持点击上传。

设置 `multiple` 后，在 `IE10+` 可以一次上传多个文件。
```vue
<script setup lang="ts">
import type { UploadEmits } from '@sue/design-web-vue'
import { InboxOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'

const handleChange: UploadEmits['change'] = (info) => {
  const { status } = info.file
  if (status !== 'uploading') {
    console.log(info.file, info.fileList)
  }
  if (status === 'done') {
    message.success(`${info.file.name} file uploaded successfully.`)
  }
  else if (status === 'error') {
    message.error(`${info.file.name} file upload failed.`)
  }
}

const handleDrop: UploadEmits['drop'] = (event) => {
  console.log('Dropped files', event.dataTransfer?.files)
}
</script>

<template>
  <sue-upload-dragger
    name="file"
    multiple
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    @change="handleChange"
    @drop="handleDrop"
  >
    <p class="ant-upload-drag-icon">
      <InboxOutlined />
    </p>
    <p class="ant-upload-text">
      Click or drag file to this area to upload
    </p>
    <p class="ant-upload-hint">
      Support for a single or bulk upload. Strictly prohibited from uploading company data or other
      banned files.
    </p>
  </sue-upload-dragger>
</template>
```
### 粘贴上传
复制文件后，在页面任意位置粘贴即可完成上传。
```vue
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
```
### 文件夹上传
支持上传一个文件夹里的所有文件。 [Safari 里仍然能选择文件?](#%E6%96%87%E4%BB%B6%E5%A4%B9%E4%B8%8A%E4%BC%A0%E5%9C%A8-safari-%E4%BB%8D%E7%84%B6%E5%8F%AF%E4%BB%A5%E9%80%89%E4%B8%AD%E6%96%87%E4%BB%B6)
```vue
<script setup lang="ts">
import { UploadOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-upload action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload" directory>
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload Directory
    </sue-button>
  </sue-upload>
</template>
```
### 手动上传
`beforeUpload` 返回 `false` 后，手动上传文件。
```vue
<script setup lang="ts">
import type { UploadFile, UploadProps } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { ref } from 'vue'

const fileList = ref<UploadFile[]>([])
const uploading = ref(false)

function handleUpload() {
  const formData = new FormData()
  fileList.value.forEach((file) => {
    formData.append('files[]', file as File)
  })
  uploading.value = true
  fetch('https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload', {
    method: 'POST',
    body: formData,
  })
    .then(res => res.json())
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
        <UploadOutlined />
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
```
### 只上传 png 图片
`beforeUpload` 返回 `false` 或 `Promise.reject` 时，只用于拦截上传行为，不会阻止文件进入上传列表（[原因]）。如果需要阻止列表展现，可以通过返回 `Upload.LIST_IGNORE` 实现。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadProps } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { message, Upload } from '@sue/design-web-vue'

const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  const isPng = file.type === 'image/png'
  if (!isPng) {
    message.error(`${file.name} is not a png file`)
  }
  return isPng || Upload.LIST_IGNORE
}

const handleChange: UploadEmits['change'] = (info) => {
  console.log(info.fileList)
}
</script>

<template>
  <sue-upload :before-upload="beforeUpload" @change="handleChange">
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload png only
    </sue-button>
  </sue-upload>
</template>
```
### 图片列表样式
上传文件为图片，可展示本地缩略图。`IE8/9` 不支持浏览器本地缩略图展示（[Ref](https://developer.mozilla.org/en-US/docs/Web/API/FileReader/readAsDataURL)），可以写 `thumbUrl` 属性来代替。
```vue
<script setup lang="ts">
import type { UploadFile } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'

const defaultFileList: UploadFile[] = [
  {
    uid: '0',
    name: 'xxx.png',
    status: 'uploading',
    percent: 33,
  },
  {
    uid: '-1',
    name: 'yyy.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
    thumbUrl: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-2',
    name: 'zzz.png',
    status: 'error',
  },
]
</script>

<template>
  <sue-upload
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    list-type="picture"
    :default-file-list="defaultFileList"
  >
    <sue-button type="primary">
      <template #icon>
        <UploadOutlined />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
```
### 自定义预览
自定义本地预览，用于处理非图片格式文件（例如视频文件）。
```vue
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
```
### 限制数量
通过 `maxCount` 限制上传数量。当为 `1` 时，始终用最新上传的代替当前。
```vue
<script setup lang="ts">
import { UploadOutlined } from '@sue/design-web-vue'
</script>

<template>
  <sue-space direction="vertical" style="width: 100%" size="large">
    <sue-upload
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      list-type="picture"
      :max-count="1"
    >
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload (Max: 1)
      </sue-button>
    </sue-upload>
    <sue-upload
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      list-type="picture"
      :max-count="3"
      multiple
    >
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload (Max: 3)
      </sue-button>
    </sue-upload>
  </sue-space>
</template>
```
### 上传前转换文件
使用 `beforeUpload` 转换上传的文件（例如添加水印）。
```vue
<script setup lang="ts">
import type { UploadProps } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'

const beforeUpload: UploadProps['beforeUpload'] = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => {
      const img = document.createElement('img')
      img.src = reader.result as string
      img.onload = () => {
        const canvas = document.createElement('canvas')
        canvas.width = img.naturalWidth
        canvas.height = img.naturalHeight
        const ctx = canvas.getContext('2d')
        if (!ctx) {
          resolve(file)
          return
        }
        ctx.drawImage(img, 0, 0)
        ctx.fillStyle = 'red'
        ctx.textBaseline = 'middle'
        ctx.font = '33px Arial'
        ctx.fillText('Antdv Next', 20, 20)
        canvas.toBlob((result) => {
          if (result) {
            resolve(result)
          }
          else {
            resolve(file)
          }
        })
      }
    }
  })
}
</script>

<template>
  <sue-upload
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    list-type="picture"
    :before-upload="beforeUpload"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
```
### 阿里云 OSS
使用阿里云 OSS 上传示例.
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { message } from '@sue/design-web-vue'
import { onMounted, ref } from 'vue'

interface OSSDataType {
  dir: string
  expire: string
  host: string
  accessId: string
  policy: string
  signature: string
}

const fileList = ref<UploadFile[]>([])
const ossData = ref<OSSDataType | null>(null)

function mockOSSData() {
  return Promise.resolve({
    dir: 'user-dir/',
    expire: '1577811661',
    host: 'https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload',
    accessId: 'c2hhb2RhaG9uZw==',
    policy: 'eGl4aWhhaGFrdWt1ZGFkYQ==',
    signature: 'ZGFob25nc2hhbw==',
  })
}

async function init() {
  try {
    ossData.value = await mockOSSData()
  }
  catch (err) {
    if (err instanceof Error) {
      message.error(err.message)
    }
  }
}

onMounted(() => {
  init()
})

const handleChange: UploadEmits['change'] = ({ fileList: newFileList }) => {
  console.log('Aliyun OSS:', newFileList)
  fileList.value = [...newFileList]
}

const handleRemove: UploadProps['onRemove'] = (file) => {
  fileList.value = fileList.value.filter(item => item.url !== file.url)
}

const getExtraData: UploadProps['data'] = file => ({
  key: file.url,
  OSSAccessKeyId: ossData.value?.accessId,
  policy: ossData.value?.policy,
  Signature: ossData.value?.signature,
})

const beforeUpload: UploadProps['beforeUpload'] = async (file) => {
  if (!ossData.value) {
    return false
  }

  const expire = Number(ossData.value.expire) * 1000
  if (expire < Date.now()) {
    await init()
  }

  const suffix = file.name.slice(file.name.lastIndexOf('.'))
  const filename = Date.now() + suffix
  ;(file as UploadFile).url = ossData.value.dir + filename

  return file
}
</script>

<template>
  <sue-form :label-col="{ span: 4 }">
    <sue-form-item label="Photos" name="photos">
      <sue-upload
        v-model:file-list="fileList"
        name="file"
        :action="ossData?.host"
        :data="getExtraData"
        :before-upload="beforeUpload"
        :on-remove="handleRemove"
        @change="handleChange"
      >
        <sue-button>
          <template #icon>
            <UploadOutlined />
          </template>
          Click to Upload
        </sue-button>
      </sue-upload>
    </sue-form-item>
  </sue-form>
</template>
```
### 自定义显示 icon
根据类型默认显示对应 icon
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import {
  FileExcelTwoTone,
  FilePdfTwoTone,
  FileWordTwoTone,
  LoadingOutlined,
  PaperClipOutlined,
  PictureTwoTone,
  PlusOutlined,
} from '@sue/design-web-vue'
import { h, ref } from 'vue'

type FileType = Parameters<NonNullable<UploadProps['beforeUpload']>>[0]

const previewOpen = ref(false)
const previewImage = ref('')
const fileList = ref<UploadFile[]>([
  {
    uid: '-2',
    name: 'pdf.pdf',
    status: 'done',
    url: 'http://cdn07.foxitsoftware.cn/pub/foxit/cpdf/FoxitCompanyProfile.pdf',
  },
  {
    uid: '-3',
    name: 'doc.doc',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.doc',
  },
  {
    uid: '-4',
    name: 'image.png',
    status: 'error',
  },
  {
    uid: '-5',
    name: 'pdf.pdf',
    status: 'error',
  },
  {
    uid: '-6',
    name: 'doc.doc',
    status: 'error',
  },
])

function getBase64(file: FileType) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

async function handlePreview(file: UploadFile) {
  if (!file.url && !file.preview && file.originFileObj) {
    file.preview = await getBase64(file.originFileObj as FileType)
  }
  previewOpen.value = true
  previewImage.value = (file.url || (file.preview as string)) ?? ''
}

const handleChange: UploadEmits['change'] = ({ fileList: newFileList }) => {
  fileList.value = newFileList
}

function handlePreviewOpenChange(visible: boolean) {
  previewOpen.value = visible
}

function handleAfterOpenChange(visible: boolean) {
  if (!visible) {
    previewImage.value = ''
  }
}

const fileSufIconList = [
  { icon: FilePdfTwoTone, suf: ['.pdf'] },
  { icon: FileExcelTwoTone, suf: ['.xlsx', '.xls', '.csv'] },
  { icon: FileWordTwoTone, suf: ['.doc', '.docx'] },
  {
    icon: PictureTwoTone,
    suf: ['.webp', '.svg', '.png', '.gif', '.jpg', '.jpeg', '.jfif', '.bmp', '.dpg'],
  },
]

const iconRender: UploadProps['iconRender'] = (file, listType) => {
  let icon = file.status === 'uploading' ? h(LoadingOutlined) : h(PaperClipOutlined)
  if (listType === 'picture' || listType === 'picture-card' || listType === 'picture-circle') {
    if (listType === 'picture-card' && file.status === 'uploading') {
      icon = h(LoadingOutlined)
    }
    else {
      const suffix = file.name.slice(file.name.lastIndexOf('.'))
      fileSufIconList.forEach((item) => {
        if (item.suf.includes(suffix)) {
          icon = h(item.icon)
        }
      })
    }
  }
  return icon
}
</script>

<template>
  <sue-upload
    v-model:file-list="fileList"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    list-type="picture-card"
    :on-preview="handlePreview"
    :icon-render="iconRender"
    @change="handleChange"
  >
    <template v-if="fileList.length < 8">
      <button style="border: 0; background: none" type="button">
        <PlusOutlined />
        <div style="margin-top: 8px">
          Upload
        </div>
      </button>
    </template>
  </sue-upload>
  <sue-image
    v-if="previewImage"
    :styles="{ root: { display: 'none' } }"
    :preview="{
      open: previewOpen,
      onOpenChange: handlePreviewOpenChange,
      afterOpenChange: handleAfterOpenChange,
    }"
    :src="previewImage"
  />
</template>
```
### 自定义交互图标和文件信息
使用 `showUploadList` 设置列表交互图标和其他文件信息。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import { StarOutlined, UploadOutlined } from '@sue/design-web-vue'
import { h } from 'vue'

const defaultFileList: UploadFile[] = [
  {
    uid: '1',
    name: 'xxx.png',
    size: 1234567,
    status: 'done',
    response: 'Server Error 500',
    url: 'http://www.baidu.com/xxx.png',
  },
  {
    uid: '2',
    name: 'yyy.png',
    size: 1234567,
    status: 'done',
    url: 'http://www.baidu.com/yyy.png',
  },
  {
    uid: '3',
    name: 'zzz.png',
    size: 1234567,
    status: 'error',
    response: 'Server Error 500',
    url: 'http://www.baidu.com/zzz.png',
  },
]

const handleChange: UploadEmits['change'] = ({ file, fileList }) => {
  if (file?.status !== 'uploading') {
    console.log(file, fileList)
  }
}

const showUploadList: UploadProps['showUploadList'] = {
  extra: ({ size = 0 }) => {
    return h('span', { style: { color: '#cccccc' } }, `(${(size / 1024 / 1024).toFixed(2)}MB)`)
  },
  showDownloadIcon: true,
  downloadIcon: 'Download',
  showRemoveIcon: true,
  removeIcon: h(StarOutlined, {
    onClick: (event: MouseEvent) => console.log(event, 'custom removeIcon event'),
  }),
}
</script>

<template>
  <sue-upload
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    :default-file-list="defaultFileList"
    :show-upload-list="showUploadList"
    @change="handleChange"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Upload
    </sue-button>
  </sue-upload>
</template>
```
### 上传列表拖拽排序
使用 `itemRender` ，我们可以使用原生 drag 来实现对上传列表拖拽排序。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const fileList = ref<UploadFile[]>([
  {
    uid: '-1',
    name: 'image1.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-2',
    name: 'image2.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-3',
    name: 'image3.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-4',
    name: 'image4.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-5',
    name: 'image.png',
    status: 'error',
  },
])

const draggingUid = ref<string | null>(null)

const handleChange: UploadEmits['change'] = ({ fileList: newFileList }) => {
  fileList.value = newFileList
}

function handleDragStart(uid: string, event: DragEvent) {
  draggingUid.value = uid
  event.dataTransfer?.setData('text/plain', uid)
}

function handleDragEnd() {
  draggingUid.value = null
}

function handleDrop(overUid: string, event: DragEvent) {
  const activeUid = event.dataTransfer?.getData('text/plain')
  if (!activeUid || activeUid === overUid) {
    return
  }
  const activeIndex = fileList.value.findIndex(file => file.uid === activeUid)
  const overIndex = fileList.value.findIndex(file => file.uid === overUid)
  if (activeIndex < 0 || overIndex < 0) {
    return
  }
  const nextList = fileList.value.slice()
  const [moved] = nextList.splice(activeIndex, 1)
  nextList.splice(overIndex, 0, moved)
  fileList.value = nextList
}
</script>

<template>
  <sue-upload
    v-model:file-list="fileList"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    @change="handleChange"
  >
    <template #itemRender="{ originNode, file }">
      <div
        class="upload-sort-item"
        :class="{ 'is-dragging': draggingUid === file.uid }"
        draggable="true"
        @dragstart="(event) => handleDragStart(file.uid, event)"
        @dragover.prevent
        @drop="(event) => handleDrop(file.uid, event)"
        @dragend="handleDragEnd"
      >
        <component :is="originNode" />
      </div>
    </template>
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Click to Upload
    </sue-button>
  </sue-upload>
</template>

<style scoped>
.upload-sort-item {
  cursor: move;
}

.is-dragging a {
  pointer-events: none;
}
</style>
```
### 上传前裁切图片
配合 [antd-img-crop] 实现上传前裁切图片。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import { ref } from 'vue'

type FileType = Parameters<NonNullable<UploadProps['beforeUpload']>>[0]

const fileList = ref<UploadFile[]>([
  {
    uid: '-1',
    name: 'image.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
])

function getBase64(file: FileType) {
  return new Promise<string>((resolve, reject) => {
    const reader = new FileReader()
    reader.readAsDataURL(file)
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = error => reject(error)
  })
}

function loadImage(src: string) {
  return new Promise<HTMLImageElement>((resolve, reject) => {
    const img = new Image()
    img.onload = () => resolve(img)
    img.onerror = reject
    img.src = src
  })
}

async function cropToSquare(file: FileType) {
  if (!file.type.startsWith('image/')) {
    return file
  }
  const dataUrl = await getBase64(file)
  const img = await loadImage(dataUrl)
  const size = Math.min(img.width, img.height)
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')
  if (!ctx) {
    return file
  }
  const startX = (img.width - size) / 2
  const startY = (img.height - size) / 2
  ctx.drawImage(img, startX, startY, size, size, 0, 0, size, size)
  return new Promise<File>((resolve) => {
    canvas.toBlob((blob) => {
      if (!blob) {
        resolve(file as File)
        return
      }
      resolve(new File([blob], file.name, { type: file.type || 'image/png' }))
    }, file.type || 'image/png')
  })
}

const beforeUpload: UploadProps['beforeUpload'] = async (file) => {
  return cropToSquare(file)
}

const handleChange: UploadEmits['change'] = ({ fileList: newFileList }) => {
  fileList.value = newFileList
}

async function handlePreview(file: UploadFile) {
  let src = file.url as string
  if (!src && file.originFileObj) {
    src = await getBase64(file.originFileObj as FileType)
  }
  const image = new Image
  image.src = src
  const imgWindow = window.open(src)
  imgWindow?.document.write(image.outerHTML)
}
</script>

<template>
  <sue-upload
    v-model:file-list="fileList"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    list-type="picture-card"
    :before-upload="beforeUpload"
    :on-preview="handlePreview"
    @change="handleChange"
  >
    <template v-if="fileList.length < 5">
      + Upload
    </template>
  </sue-upload>
</template>
```
### 自定义进度条样式
使用 `progress` 属性自定义进度条样式。
```vue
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

function formatPercent(percent?: number) {
  return percent && `${Number.parseFloat(percent.toFixed(2))}%`
}
</script>

<template>
  <sue-upload
    name="file"
    action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
    :headers="{
      authorization: 'authorization-text',
    }"
    :progress="{
      strokeColor: {
        '0%': '#108ee9',
        '100%': '#87d068',
      },
      size: 3,
      format: formatPercent,
    }"
    @change="handleChange"
  >
    <sue-button>
      <template #icon>
        <UploadOutlined />
      </template>
      Click to Upload
    </sue-button>
  </sue-upload>
</template>
```
### 自定义语义结构的样式和类
通过 `classes` 和 `styles` 传入对象/函数可以自定义 Upload 的[语义化结构](#semantic-upload)样式。
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile, UploadProps } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'

const classes: UploadProps['classes'] = {
  root: 'upload-demo-root',
}

const stylesObject: UploadProps['styles'] = {
  item: {
    borderRadius: 2,
    backgroundColor: 'rgba(5, 5, 5, 0.06)',
    height: '30px',
  },
}

const stylesFn: UploadProps['styles'] = (info) => {
  if (info.props.multiple) {
    return {
      root: { border: '1px solid #5459AC' },
      item: {
        borderRadius: 2,
        backgroundColor: 'rgba(5, 5, 5, 0.06)',
        height: '30px',
      },
    }
  }
  return {}
}

const defaultFileList: UploadFile[] = [
  {
    uid: '1',
    name: 'xxx.png',
    status: 'uploading',
    url: 'http://www.baidu.com/xxx.png',
    percent: 33,
  },
  {
    uid: '2',
    name: 'yyy.png',
    status: 'done',
    url: 'http://www.baidu.com/yyy.png',
  },
  {
    uid: '3',
    name: 'zzz.png',
    status: 'error',
    response: 'Server Error 500',
    url: 'http://www.baidu.com/zzz.png',
  },
]

const handleChange: UploadEmits['change'] = ({ file, fileList }) => {
  if (file?.status !== 'uploading') {
    console.log(file, fileList)
  }
}
</script>

<template>
  <sue-flex gap="large" vertical>
    <sue-upload
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      :classes="classes"
      :default-file-list="defaultFileList"
      :styles="stylesObject"
      @change="handleChange"
    >
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload
      </sue-button>
    </sue-upload>
    <sue-upload
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      :classes="classes"
      :default-file-list="defaultFileList"
      :styles="stylesFn"
      multiple
      @change="handleChange"
    >
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload
      </sue-button>
    </sue-upload>
  </sue-flex>
</template>

<style>
.upload-demo-root {
  border-radius: 6px;
  padding: 12px;
}
</style>
```
### 组件 Token
Component Token Debug.
```vue
<script setup lang="ts">
import type { UploadEmits, UploadFile } from '@sue/design-web-vue'
import { UploadOutlined } from '@sue/design-web-vue'

const defaultFileList: UploadFile[] = [
  {
    uid: '1',
    name: 'xxx.png',
    status: 'uploading',
    url: 'http://www.baidu.com/xxx.png',
    percent: 33,
  },
  {
    uid: '2',
    name: 'yyy.png',
    status: 'done',
    url: 'http://www.baidu.com/yyy.png',
  },
  {
    uid: '3',
    name: 'zzz.png',
    status: 'error',
    response: 'Server Error 500',
    url: 'http://www.baidu.com/zzz.png',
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
      action="https://660d2bd96ddfa2943b33731c.mockapi.io/api/upload"
      :default-file-list="defaultFileList"
      @change="handleChange"
    >
      <sue-button>
        <template #icon>
          <UploadOutlined />
        </template>
        Upload
      </sue-button>
    </sue-upload>
  </sue-config-provider>
</template>
```

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| accept | 接受上传的文件类型，详见 [input accept Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept) | string \| [AcceptObject](#acceptobject) | - |  |
| action | 上传的地址 | string \| (file) => Promise&lt;string> | - |  |
| beforeUpload | 上传文件之前的钩子，参数为上传的文件，若返回 `false` 则停止上传。支持返回一个 Promise 对象，Promise 对象 reject 时则停止上传，resolve 时开始上传（ resolve 传入 `File` 或 `Blob` 对象则上传 resolve 传入对象）；也可以返回 `Upload.LIST_IGNORE`，此时列表中将不展示此文件。 **注意：IE9 不支持该方法** | (file: [RcFile](#rcfile), fileList: [RcFile[]](#rcfile)) => boolean \| Promise&lt;File> \| `Upload.LIST_IGNORE` | - |  |
| customRequest | 通过覆盖默认的上传行为，可以自定义自己的上传实现 | ( options: [RequestOptions](#request-options), info: \{ defaultRequest: (option: [RequestOptions](#request-options)) => void; \} ) => void | - | - |
| classes | 用于自定义组件内部各语义化结构的 class，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), string> \| (info: \{ props \})=> Record<[SemanticDOM](#semantic-dom), string> | - |  |
| data | 上传所需额外参数或返回上传额外参数的方法 | object\|(file) => object \| Promise&lt;object> | - |  |
| directory | 支持上传文件夹（[caniuse](https://caniuse.com/#feat=input-file-directory)） | boolean | false |  |
| disabled | 是否禁用 | boolean | false | 对于自定义 Upload children 时请将 disabled 属性同时传给 child node 确保 disabled 渲染效果保持一致 |
| fileList | 已经上传的文件列表（受控），使用此参数时，如果遇到 `onChange` 只调用一次的问题，请参考 [#2423]，支持 `v-model:file-list` | [UploadFile](#uploadfile)\[] | - |  |
| headers | 设置上传的请求头部，IE10 以上有效 | object | - |  |
| iconRender | 自定义显示 icon | (file: UploadFile, listType?: UploadListType) => VueNode | - |  |
| isImageUrl | 自定义缩略图是否使用 &lt;img /> 标签进行显示 | (file: UploadFile) => boolean | [(内部实现)] |  |
| itemRender | 自定义上传列表项 | (originNode: VueNode, file: UploadFile, fileList: object\[], actions: \{ download: function, preview: function, remove: function \}) => React.VueNode | - | - |
| listType | 上传列表的内建样式，支持四种基本样式 `text`, `picture`, `picture-card` 和 `picture-circle` | string | `text` | - |
| maxCount | 限制上传数量。当为 1 时，始终用最新上传的文件代替当前文件 | number | - | - |
| method | 上传请求的 http method | string | `post` |  |
| multiple | 是否支持多选文件，`ie10+` 支持。开启后按住 ctrl 可选择多个文件 | boolean | false |  |
| name | 发到后台的文件参数名 | string | `file` |  |
| openFileDialogOnClick | 点击打开文件对话框 | boolean | true |  |
| pastable | 是否支持粘贴文件 | boolean | false | - |
| previewFile | 自定义文件预览逻辑 | (file: File \| Blob) => Promise&lt;dataURL: string> | - |  |
| progress | 自定义进度条样式 | [ProgressProps](/components/progress-cn#api)（仅支持 `type="line"`） | \{ strokeWidth: 2, showInfo: false \} | - |
| showUploadList | 是否展示文件列表, 可设为一个对象，用于单独设定 `extra`, `showPreviewIcon`, `showRemoveIcon`, `showDownloadIcon`, `removeIcon` 和 `downloadIcon` | boolean \| \{ extra?: VueNode \| (file: UploadFile) => VueNode, showPreviewIcon?: boolean \| (file: UploadFile) => boolean, showDownloadIcon?: boolean \| (file: UploadFile) => boolean, showRemoveIcon?: boolean \| (file: UploadFile) => boolean, previewIcon?: VueNode \| (file: UploadFile) => VueNode, removeIcon?: VueNode \| (file: UploadFile) => VueNode, downloadIcon?: VueNode \| (file: UploadFile) => VueNode \} | true | - |
| styles | 用于自定义组件内部各语义化结构的行内 style，支持对象或函数 | Record<[SemanticDOM](#semantic-dom), CSSProperties> \| (info: \{ props \})=> Record<[SemanticDOM](#semantic-dom), CSSProperties> | - |  |
| withCredentials | 上传请求时是否携带 cookie | boolean | false |  |

### 事件 {#events}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| change | 上传文件改变时的回调，上传每个阶段都会触发该事件。详见 [onChange](#onchange) | function | - |  |
| drop | 当文件被拖入上传区域时执行的回调功能 | (event: React.DragEvent) => void | - | - |
| download | 点击下载文件时的回调，如果没有指定，则默认跳转到文件 url 对应的标签页 | function(file): void | (跳转新标签页) |  |
| preview | 点击文件链接或预览图标时的回调 | function(file) | - |  |
| remove | 点击移除文件时的回调，返回值为 false 时不移除。支持返回一个 Promise 对象，Promise 对象 resolve(false) 或 reject 时不移除 | function(file): boolean \| Promise | - |  |

### 插槽 {#slots}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| itemRender | 自定义上传列表项 | ( ctx:\{ originNode: VNode, file: UploadFile, fileList: object\[], actions: \{ download: function, preview: function, remove: function \}\}) => VueNode | - | - |
| iconRender | 自定义显示 icon | (ctx:\{ file: UploadFile, listType?: UploadListType\}) => VueNode | - |  |

## 类型 {#types}

### VcFile {#vcfile}

继承自 [File](https://developer.mozilla.org/zh-CN/docs/Web/API/File)。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| uid | 唯一标识符，不设置时会自动生成 | string | - | - |
| lastModifiedDate | 上次修改文件的日期和时间 | date | - | - |

### UploadFile

继承自 [File](https://developer.mozilla.org/zh-CN/docs/Web/API/File)，附带额外属性用于渲染。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| crossOrigin | CORS 属性设置 | `'anonymous'` \| `'use-credentials'` \| `''` | - | - |
| name | 文件名 | string | - | - |
| percent | 上传进度 | number | - | - |
| status | 上传状态，不同状态展示颜色也会有所不同 | `error` \| `done` \| `uploading` \| `removed` | - | - |
| thumbUrl | 缩略图地址 | string | - | - |
| uid | 唯一标识符，不设置时会自动生成 | string | - | - |
| url | 下载地址 | string | - | - |

### RequestOptions {#request-options}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| action | 上传的地址 | string | - | - |
| data | 上传所需额外参数或返回上传额外参数的方法 | Record<string, unknown> | - | - |
| filename | 文件名 | string | - | - |
| file | 文件信息 | [UploadFile](#uploadfile) | - | - |
| withCredentials | 上传请求时是否携带 cookie | boolean | - | - |
| headers | 上传的请求头部 | Record<string, string> | - | - |
| method | 上传请求的 http method | string | - | - |
| onProgress | 上传进度回调 | (event: object, file: UploadFile) => void | - | - |
| onError | 上传失败回调 | (event: object, body?: object) => void | - | - |
| onSuccess | 上传成功回调 | (body: object, fileOrXhr?: UploadFile \| XMLHttpRequest) => void | - | - |

### onChange {#onchange}

> 💡 上传中、完成、失败都会调用这个函数。

文件状态改变的回调，返回为：

```ts
{
  file: { /* ... */ },
  fileList: [ /* ... */ ],
  event: { /* ... */ },
}
```

1. `file` 当前操作的文件对象。

   ```ts
   {
      uid: 'uid',      // 文件唯一标识，建议设置为负数，防止和内部产生的 id 冲突
      name: 'xx.png',   // 文件名
      status: 'done' | 'uploading' | 'error' | 'removed' , //  beforeUpload 拦截的文件没有 status 状态属性
      response: '{"status": "success"}', // 服务端响应内容
      linkProps: '{"download": "image"}', // 下载链接额外的 HTML 属性
   }
   ```

2. `fileList` 当前的文件列表。

3. `event` 上传中的服务端响应内容，包含了上传进度等信息，高级浏览器支持。

### AcceptConfig {#acceptconfig}

```ts
{
  format: string;
  filter?: 'native' | ((file: VcFile) => boolean);
}
```

用于配置文件类型接受的规则对象。

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| format | 接受的文件类型，与原生 input accept 属性相同，支持 MIME 类型、文件扩展名等格式。详见 [input accept Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept) | string | - | - |
| filter | 文件过滤规则。设置为 `'native'` 时使用浏览器原生过滤行为；设置为函数时可以自定义过滤逻辑，函数返回 `true` 表示接受该文件，返回 `false` 表示拒绝 | `'native'` \| `(file: VcFile) => boolean` | - | - |

## 语义化 DOM {#semantic-dom}

<demo src="./demo/_semantic.vue" simplify></demo>

## 主题变量（Design Token）{#design-token}

<ComponentTokenTable component="Upload"></ComponentTokenTable>

查看 [定制主题](/docs/vue/customize-theme) 了解如何使用主题变量。

## FAQ

### 服务端如何实现？ {#faq-server-implement}

- 服务端上传接口实现可以参考 [jQuery-File-Upload]。
- 如果要做本地 mock 可以参考这个 [express 的例子]。

### 如何显示下载链接？ {#faq-show-download-link}

请使用 `fileList` 属性设置数组项的 `url` 属性进行展示控制。

### `customRequest` 怎么使用？ {#faq-custom-request}

请参考 <>。

### 为何 `fileList` 受控时，上传不在列表中的文件不会触发 `onChange` 后续的 `status` 更新事件？ {#faq-filelist-controlled-status}

`onChange` 事件仅会作用于在列表中的文件，因而 `fileList` 不存在对应文件时后续事件会被忽略。

### `onChange` 为什么有时候返回 File 有时候返回 `{ originFileObj: File }`？ {#faq-on-change-return-type}

历史原因，在 `beforeUpload` 返回 `false` 时，会返回 `File` 对象。在下个大版本我们会统一返回 `{ originFileObj: File }` 对象。当前版本已经兼容所有场景下 `info.file.originFileObj` 获取原 `File` 写法。你可以提前切换。

### 为何有时 Chrome 点击 Upload 无法弹出文件选择框？ {#faq-chrome-file-picker}

与 `antd` 无关，原生上传也会失败。请重启 `Chrome` 浏览器，让其完成升级工作。

<img alt="点击 Chrome 重启启动按钮" src="" width="800" />

相关 `issue`：

- [#48007]
- [#32672]
- [#32913]
- [#33988]

### 文件夹上传在 Safari 仍然可以选中文件? {#faq-safari-folder-upload}

组件内部是以 `directory`、`webkitdirectory` 属性控制 input 来实现文件夹选择的, 但似乎在 Safari 的实现中，[并不会阻止用户选择文件](https://stackoverflow.com/q/55649945/3040605)。可以通过 `accept` 配置来解决此问题，例如：

```ts
accept = {
  // 不允许选择任何文件
  format: `.${'n'.repeat(100)}`,
  // 当选择文件夹后，接受所有文件夹内的文件
  filter:  => true,
}
```
