<docs lang="zh-CN">
此处列出 Antv Next 中需要国际化支持的组件，你可以在演示里切换语言。
</docs>

<docs lang="en-US">
Components which need localization support are listed here, you can toggle the language in the demo.
</docs>

<script setup lang="ts">
import type { ConfigProviderProps, TableProps, TourStepItem, UploadFile } from '@sue/design-web-vue'

import { EllipsisOutlined } from '@sue/design-web-vue'
import { Modal, theme } from '@sue/design-web-vue'
import enUS from '@sue/design-web-vue/locale/en_US'
import zhCN from '@sue/design-web-vue/locale/zh_CN'
import dayjs from 'dayjs'
import { reactive, ref, shallowRef, watch } from 'vue'
import 'dayjs/locale/zh-cn'

type Locale = ConfigProviderProps['locale']

dayjs.locale('en')

const { token } = theme.useToken()

const localeName = ref<'en-US' | 'zh-CN'>('en-US')

const locale = ref<Locale>(enUS)
const open = ref(false)
const tourOpen = ref(false)
const tourRef1 = shallowRef()
const tourRef2 = shallowRef()
const tourRef3 = shallowRef()

watch(localeName, (next) => {
  dayjs.locale(next === 'zh-CN' ? 'zh-cn' : 'en')
  locale.value = next === 'zh-CN' ? zhCN : enUS
})

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
    filters: [{ text: 'filter1', value: 'filter1' }],
  },
  {
    title: 'Age',
    dataIndex: 'age',
  },
]

const steps: TourStepItem[] = [
  {
    title: 'Upload File',
    description: 'Put your files here.',
    target: tourRef1,
  },
  {
    title: 'Save',
    description: 'Save your changes.',
    target: tourRef2,
  },
  {
    title: 'Other Actions',
    description: 'Click to see other actions.',
    target: tourRef3,
  },
]

const fileList = ref<UploadFile[]>([
  {
    uid: '-1',
    name: 'image.png',
    status: 'done',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-2',
    percent: 50,
    name: 'image.png',
    status: 'uploading',
    url: 'https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png',
  },
  {
    uid: '-3',
    name: 'image.png',
    status: 'error',
  },
])

const formState = reactive({
  username: '',
  age: 100,
})

const selectOptions = [
  { label: 'jack', value: 'jack' },
  { label: 'lucy', value: 'lucy' },
]

function showModal() {
  open.value = true
}

function hideModal() {
  open.value = false
}

function info() {
  Modal.info({
    title: 'some info',
    content: 'some info',
  })
}

function confirm() {
  Modal.confirm({
    title: 'some info',
    content: 'some info',
  })
}
</script>

<template>
  <div style="margin-bottom: 16px;">
    <span style="margin-inline-end: 16px;">Change locale of components:</span>
    <yc-radio-group v-model:value="localeName">
      <yc-radio-button value="en-US">
        English
      </yc-radio-button>
      <yc-radio-button value="zh-CN">
        中文
      </yc-radio-button>
    </yc-radio-group>
  </div>
  <yc-config-provider :locale="locale">
    <yc-space
      vertical
      :size="[0, 16]"
      :style="{
        width: '100%',
        paddingTop: '16px',
        borderTop: `1px solid ${token.colorBorder}`,
      }"
    >
      <yc-pagination :default-current="1" :total="50" show-size-changer />
      <yc-space wrap>
        <yc-select show-search style="width: 200px" :options="selectOptions" />
        <yc-date-picker />
        <yc-time-picker />
        <yc-range-picker />
      </yc-space>
      <yc-space wrap>
        <yc-button type="primary" @click="showModal">
          Show Modal
        </yc-button>
        <yc-button @click="info">
          Show info
        </yc-button>
        <yc-button @click="confirm">
          Show confirm
        </yc-button>
        <yc-popconfirm title="Question?">
          <a href="#">Click to confirm</a>
        </yc-popconfirm>
      </yc-space>
      <yc-transfer :data-source="[]" show-search :target-keys="[]" />
      <div :style="{ width: '320px', border: `1px solid ${token.colorBorder}`, borderRadius: '8px' }">
        <yc-calendar :fullscreen="false" :value="dayjs()" />
      </div>
      <yc-form
        :model="formState"
        auto-complete="off"
        :label-col="{ sm: { span: 4 } }"
        :wrapper-col="{ span: 6 }"
      >
        <yc-form-item label="Username" name="username" :rules="[{ required: true }]">
          <yc-input v-model:value="formState.username" :style="{ width: '200px' }" />
        </yc-form-item>
        <yc-form-item
          label="Age"
          name="age"
          :rules="[{ type: 'number', min: 0, max: 99 }]"
        >
          <yc-input-number v-model:value="formState.age" :style="{ width: '200px' }" />
        </yc-form-item>
        <yc-form-item :wrapper-col="{ offset: 2, span: 6 }">
          <yc-button type="primary" html-type="submit">
            Submit
          </yc-button>
        </yc-form-item>
      </yc-form>
      <yc-table :data-source="[]" :columns="columns" />
      <yc-modal v-model:open="open" title="Locale Modal" @cancel="hideModal">
        <p>Locale Modal</p>
      </yc-modal>
      <yc-space wrap :size="80">
        <yc-qrcode value="https://ant.design/" status="expired" @refresh="() => console.log('refresh')" />
        <yc-image
          :width="160"
          src="https://zos.alipayobjects.com/rmsportal/jkjgkEfvpUPVyRjUImniVslZfWPnJuuZ.png"
        />
      </yc-space>
      <yc-upload v-model:file-list="fileList" list-type="picture-card">
        <div style="padding: 8px 0">
          Upload
        </div>
      </yc-upload>
      <yc-divider title-placement="start">
        Tour
      </yc-divider>
      <yc-button type="primary" @click="tourOpen = true">
        Begin Tour
      </yc-button>
      <yc-space>
        <yc-button ref="tourRef1">
          Upload
        </yc-button>
        <yc-button ref="tourRef2" type="primary">
          Save
        </yc-button>
        <yc-button ref="tourRef3">
          <template #icon>
            <EllipsisOutlined />
          </template>
        </yc-button>
      </yc-space>
      <yc-tour v-model:open="tourOpen" :steps="steps" />
    </yc-space>
  </yc-config-provider>
</template>
