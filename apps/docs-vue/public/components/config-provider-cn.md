# ConfigProvider

## 何时使用 {#when-to-use}

为应用内组件提供统一配置，例如国际化、方向、尺寸、主题或波纹效果。

## 使用 {#usage}

ConfigProvider 使用 Vue 的 provide/inject 特性，只需在应用外围包裹一次即可全局生效。

```vue
<template>
  <sue-config-provider direction="rtl">
    <App />
  </sue-config-provider>
</template>
```

### 内容安全策略（CSP）{#csp}

部分组件为了支持波纹效果，使用了动态样式。如果开启了 Content Security Policy (CSP)，你可以通过 `csp` 属性来进行配置：

```vue
<template>
  <sue-config-provider :csp="{ nonce: 'YourNonceCode' }">
    <sue-button>My Button</sue-button>
  </sue-config-provider>
</template>
```

## 代码演示 {#examples}

### 国际化
此处列出 Antv Next 中需要国际化支持的组件，你可以在演示里切换语言。
```vue
<script setup lang="ts">
import { Ellipsis } from '@lucide/vue'
import type { ConfigProviderProps, TableProps, TourStepItem, UploadFile } from '@w-sue/design-web-vue'

import { Modal, theme } from '@w-sue/design-web-vue'
import enUS from '@w-sue/design-web-vue/locale/en_US'
import zhCN from '@w-sue/design-web-vue/locale/zh_CN'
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
    url: '/demo/placeholder.svg',
  },
  {
    uid: '-2',
    percent: 50,
    name: 'image.png',
    status: 'uploading',
    url: '/demo/placeholder.svg',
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
    <sue-radio-group v-model:value="localeName">
      <sue-radio-button value="en-US">
        English
      </sue-radio-button>
      <sue-radio-button value="zh-CN">
        中文
      </sue-radio-button>
    </sue-radio-group>
  </div>
  <sue-config-provider :locale="locale">
    <sue-space
      vertical
      :size="[0, 16]"
      :style="{
        width: '100%',
        paddingTop: '16px',
        borderTop: `1px solid ${token.colorBorder}`,
      }"
    >
      <sue-pagination :default-current="1" :total="50" show-size-changer />
      <sue-space wrap>
        <sue-select show-search style="width: 200px" :options="selectOptions" />
        <sue-date-picker />
        <sue-time-picker />
        <sue-range-picker />
      </sue-space>
      <sue-space wrap>
        <sue-button type="primary" @click="showModal">
          Show Modal
        </sue-button>
        <sue-button @click="info">
          Show info
        </sue-button>
        <sue-button @click="confirm">
          Show confirm
        </sue-button>
        <sue-popconfirm title="Question?">
          <a href="#">Click to confirm</a>
        </sue-popconfirm>
      </sue-space>
      <sue-transfer :data-source="[]" show-search :target-keys="[]" />
      <div :style="{ width: '320px', border: `1px solid ${token.colorBorder}`, borderRadius: '8px' }">
        <sue-calendar :fullscreen="false" :value="dayjs()" />
      </div>
      <sue-form
        :model="formState"
        auto-complete="off"
        :label-col="{ sm: { span: 4 } }"
        :wrapper-col="{ span: 6 }"
      >
        <sue-form-item label="Username" name="username" :rules="[{ required: true }]">
          <sue-input v-model:value="formState.username" :style="{ width: '200px' }" />
        </sue-form-item>
        <sue-form-item
          label="Age"
          name="age"
          :rules="[{ type: 'number', min: 0, max: 99 }]"
        >
          <sue-input-number v-model:value="formState.age" :style="{ width: '200px' }" />
        </sue-form-item>
        <sue-form-item :wrapper-col="{ offset: 2, span: 6 }">
          <sue-button type="primary" html-type="submit">
            Submit
          </sue-button>
        </sue-form-item>
      </sue-form>
      <sue-table :data-source="[]" :columns="columns" />
      <sue-modal v-model:open="open" title="Locale Modal" @cancel="hideModal">
        <p>Locale Modal</p>
      </sue-modal>
      <sue-space wrap :size="80">
        <sue-qrcode value="https://design.example" status="expired" @refresh="() => console.log('refresh')" />
        <sue-image
          :width="160"
          src="/demo/placeholder.svg"
        />
      </sue-space>
      <sue-upload v-model:file-list="fileList" list-type="picture-card">
        <div style="padding: 8px 0">
          Upload
        </div>
      </sue-upload>
      <sue-divider title-placement="start">
        Tour
      </sue-divider>
      <sue-button type="primary" @click="tourOpen = true">
        Begin Tour
      </sue-button>
      <sue-space>
        <sue-button ref="tourRef1">
          Upload
        </sue-button>
        <sue-button ref="tourRef2" type="primary">
          Save
        </sue-button>
        <sue-button ref="tourRef3">
          <template #icon>
            <Ellipsis  />
          </template>
        </sue-button>
      </sue-space>
      <sue-tour v-model:open="tourOpen" :steps="steps" />
    </sue-space>
  </sue-config-provider>
</template>
```
### 方向
这里列出了支持 `rtl` 方向的组件，您可以在演示中切换方向。
```vue
<script setup lang="ts">
import { ChevronLeft, ChevronRight, Download, Minus, Plus, Search as SearchIcon, Smile } from '@lucide/vue'
import type { ConfigProviderProps, TreeDataNode, TreeSelectEmits } from '@w-sue/design-web-vue'

import { computed, ref } from 'vue'

type DirectionType = ConfigProviderProps['direction']

type Placement = 'bottomLeft' | 'bottomRight' | 'topLeft' | 'topRight'

const direction = ref<DirectionType>('ltr')
const placement = computed<Placement>(() => (direction.value === 'rtl' ? 'bottomRight' : 'bottomLeft'))

const rateValue = ref(2.5)
const modalOpen = ref(false)
const badgeCount = ref(5)
const showBadge = ref(true)

const cascaderOptions = [
  {
    value: 'tehran',
    label: 'تهران',
    children: [
      {
        value: 'tehran-c',
        label: 'تهران',
        children: [
          {
            value: 'saadat-abad',
            label: 'سعادت آباد',
          },
        ],
      },
    ],
  },
  {
    value: 'ardabil',
    label: 'اردبیل',
    children: [
      {
        value: 'ardabil-c',
        label: 'اردبیل',
        children: [
          {
            value: 'pirmadar',
            label: 'پیرمادر',
          },
        ],
      },
    ],
  },
  {
    value: 'gilan',
    label: 'گیلان',
    children: [
      {
        value: 'rasht',
        label: 'رشت',
        children: [
          {
            value: 'district-3',
            label: 'منطقه ۳',
          },
        ],
      },
    ],
  },
]

const treeData: TreeDataNode[] = [
  {
    title: 'parent 1',
    key: '0-0',
    children: [
      {
        title: 'parent 1-0',
        key: '0-0-0',
        disabled: true,
        children: [
          {
            title: 'leaf',
            key: '0-0-0-0',
            disableCheckbox: true,
          },
          {
            title: 'leaf',
            key: '0-0-0-1',
          },
        ],
      },
      {
        title: 'parent 1-1',
        key: '0-0-1',
        children: [{ title: 'sss', key: '0-0-1-0' }],
      },
    ],
  },
]

const treeSelectData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          {
            value: 'my leaf',
            title: 'my leaf',
          },
          {
            value: 'your leaf',
            title: 'your leaf',
          },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          {
            value: 'random3',
            title: 'random3',
          },
        ],
      },
    ],
  },
]

const treeSelectValue = ref()

function cascaderFilter(inputValue: string, path: { label: string }[]) {
  return path.some(option => option.label.toLowerCase().includes(inputValue.toLowerCase()))
}

function onCascaderChange(value: any) {
  console.log(value)
}

function showModal() {
  modalOpen.value = true
}

function handleModalOk() {
  modalOpen.value = false
}

function handleModalCancel() {
  modalOpen.value = false
}

function increaseBadge() {
  badgeCount.value += 1
}

function declineBadge() {
  badgeCount.value = Math.max(badgeCount.value - 1, 0)
}

const handleTreeSelectScroll: TreeSelectEmits['popupScroll'] = (e) => {
  console.log('popup scroll', e)
}
</script>

<template>
  <div style="margin-bottom: 16px;">
    <span style="margin-inline-end: 16px;">Change direction of components:</span>
    <sue-radio-group v-model:value="direction">
      <sue-radio-button value="ltr">
        LTR
      </sue-radio-button>
      <sue-radio-button value="rtl">
        RTL
      </sue-radio-button>
    </sue-radio-group>
  </div>
  <sue-config-provider :direction="direction">
    <div class="direction-components">
      <sue-row>
        <sue-col :span="24">
          <sue-divider title-placement="start">
            Cascader example
          </sue-divider>
          <sue-cascader
            :options="cascaderOptions"
            placeholder="یک مورد انتخاب کنید"
            :placement="placement"
            @change="onCascaderChange"
          >
            <template #suffixIcon>
              <SearchIcon  />
            </template>
          </sue-cascader>
          &nbsp;&nbsp;&nbsp;&nbsp;With search:&nbsp;&nbsp;
          <sue-cascader
            :options="cascaderOptions"
            placeholder="Select an item"
            :placement="placement"
            :show-search="{ filter: cascaderFilter } as any"
            @change="onCascaderChange"
          >
            <template #suffixIcon>
              <Smile  />
            </template>
          </sue-cascader>
        </sue-col>
      </sue-row>
      <br>
      <sue-row>
        <sue-col :span="12">
          <sue-divider title-placement="start">
            Switch example
          </sue-divider>
          &nbsp;&nbsp;
          <sue-switch default-checked />
          &nbsp;&nbsp;
          <sue-switch default-checked loading />
          &nbsp;&nbsp;
          <sue-switch loading size="small" />
        </sue-col>
        <sue-col :span="12">
          <sue-divider title-placement="start">
            Radio Group example
          </sue-divider>
          <sue-radio-group default-value="c" button-style="solid">
            <sue-radio-button value="a">
              تهران
            </sue-radio-button>
            <sue-radio-button value="b" disabled>
              اصفهان
            </sue-radio-button>
            <sue-radio-button value="c">
              فارس
            </sue-radio-button>
            <sue-radio-button value="d">
              خوزستان
            </sue-radio-button>
          </sue-radio-group>
        </sue-col>
      </sue-row>
      <br>
      <sue-row>
        <sue-col :span="12">
          <sue-divider title-placement="start">
            Button example
          </sue-divider>
          <div class="button-demo">
            <sue-button type="primary">
              <template #icon>
                <Download  />
              </template>
            </sue-button>
            <sue-button type="primary" shape="circle">
              <template #icon>
                <Download  />
              </template>
            </sue-button>
            <sue-button type="primary" shape="round">
              <template #icon>
                <Download  />
              </template>
            </sue-button>
            <sue-button type="primary" shape="round">
              <template #icon>
                <Download  />
              </template>
              Download
            </sue-button>
            <sue-button type="primary">
              <template #icon>
                <Download  />
              </template>
              Download
            </sue-button>
            <br>
            <sue-space-compact>
              <sue-button type="primary">
                <template #icon>
                  <ChevronLeft  />
                </template>
                Backward
              </sue-button>
              <sue-button type="primary" icon-placement="end">
                <template #icon>
                  <ChevronRight  />
                </template>
                Forward
              </sue-button>
            </sue-space-compact>
            <sue-button type="primary" loading>
              Loading
            </sue-button>
            <sue-button type="primary" size="small" loading>
              Loading
            </sue-button>
          </div>
        </sue-col>
        <sue-col :span="12">
          <sue-divider title-placement="start">
            Tree example
          </sue-divider>
          <sue-tree
            show-line
            checkable
            :default-expanded-keys="['0-0-0', '0-0-1']"
            :default-selected-keys="['0-0-0', '0-0-1']"
            :default-checked-keys="['0-0-0', '0-0-1']"
            :tree-data="treeData"
          >
            <template #titleRender="{ key, title }">
              <template v-if="key === '0-0-1-0'">
                <span style="color: #1677ff">{{ title }}</span>
              </template>
            </template>
          </sue-tree>
        </sue-col>
      </sue-row>
      <br>
      <sue-row>
        <sue-col :span="24">
          <sue-divider title-placement="start">
            Input (Space.Compact) example
          </sue-divider>
          <sue-space-compact size="large">
            <sue-input style="width: 120px" default-value="0571" />
            <sue-input style="width: 200px" default-value="26888888" />
          </sue-space-compact>
          <br>
          <sue-space-compact>
            <sue-input style="width: 20%" default-value="0571" />
            <sue-input style="width: 30%" default-value="26888888" />
          </sue-space-compact>
          <br>
          <sue-space-compact>
            <sue-select
              default-value="Option1"
              :options="[
                { label: 'Option1', value: 'Option1' },
                { label: 'Option2', value: 'Option2' },
              ]"
            />
            <sue-input style="width: 50%" default-value="input content" />
            <sue-input-number />
          </sue-space-compact>
          <br>
          <sue-input-search placeholder="input search text" enter-button="Search" size="large" />
          <br>
          <br>
          <div style="margin-bottom: 16px">
            <sue-space-compact>
              <sue-select
                default-value="Http://"
                style="width: 90px"
                :options="[
                  { label: 'Http://', value: 'Http://' },
                  { label: 'Https://', value: 'Https://' },
                ]"
              />
              <sue-input default-value="mysite" />
              <sue-select
                default-value=".com"
                style="width: 80px"
                :options="[
                  { label: '.com', value: '.com' },
                  { label: '.jp', value: '.jp' },
                  { label: '.cn', value: '.cn' },
                  { label: '.org', value: '.org' },
                ]"
              />
            </sue-space-compact>
          </div>
          <br>
          <sue-row>
            <sue-col :span="12">
              <sue-divider title-placement="start">
                Select example
              </sue-divider>
              <sue-space wrap>
                <sue-select
                  mode="multiple"
                  :default-value="['مورچه']"
                  style="width: 120px"
                  :options="[
                    { label: 'jack', value: 'jack' },
                    { label: 'مورچه', value: 'مورچه' },
                    { label: 'disabled', value: 'disabled', disabled: true },
                    { label: 'yiminghe', value: 'Yiminghe' },
                  ]"
                />
                <sue-select
                  disabled
                  default-value="مورچه"
                  style="width: 120px"
                  :options="[{ label: 'مورچه', value: 'مورچه' }]"
                />
                <sue-select
                  loading
                  default-value="مورچه"
                  style="width: 120px"
                  :options="[{ label: 'مورچه', value: 'مورچه' }]"
                />
                <sue-select
                  show-search
                  style="width: 200px"
                  placeholder="Select a person"
                  :options="[
                    { label: 'jack', value: 'jack' },
                    { label: 'سعید', value: 'سعید' },
                    { label: 'Tom', value: 'tom' },
                  ]"
                />
              </sue-space>
            </sue-col>
            <sue-col :span="12">
              <sue-divider title-placement="start">
                TreeSelect example
              </sue-divider>
              <sue-tree-select
                v-model:value="treeSelectValue"
                show-search
                style="width: 100%"
                :tree-data="treeSelectData"
                :styles="{
                  popup: {
                    root: { maxHeight: '400px', overflow: 'auto' },
                  },
                }"
                placeholder="Please select"
                allow-clear
                tree-default-expand-all
                @popup-scroll="handleTreeSelectScroll"
              >
                <template #treeTitleRender="item">
                  <template v-if="item.value === 'random3'">
                    <b style="color: #08c">sss</b>
                  </template>
                </template>
              </sue-tree-select>
            </sue-col>
          </sue-row>
          <br>
          <sue-row>
            <sue-col :span="24">
              <sue-divider title-placement="start">
                Modal example
              </sue-divider>
              <sue-button type="primary" @click="showModal">
                Open Modal
              </sue-button>
              <sue-modal
                v-model:open="modalOpen"
                title="پنچره ساده"
                @ok="handleModalOk"
                @cancel="handleModalCancel"
              >
                <p>نگاشته‌های خود را اینجا قراردهید</p>
                <p>نگاشته‌های خود را اینجا قراردهید</p>
                <p>نگاشته‌های خود را اینجا قراردهید</p>
              </sue-modal>
            </sue-col>
          </sue-row>
          <br>
          <sue-row>
            <sue-col :span="24">
              <sue-divider title-placement="start">
                Timeline example
              </sue-divider>
              <sue-timeline
                orientation="horizontal"
                :items="[
                  { title: 'Finished', content: 'This is a description.', status: 'finish' },
                  { title: 'In Progress', content: 'This is a description.', loading: true },
                  { title: 'Waiting', content: 'This is a description.', status: 'process' },
                ]"
              />
            </sue-col>
          </sue-row>
          <br>
          <sue-row>
            <sue-col :span="12">
              <sue-divider title-placement="start">
                Rate example
              </sue-divider>
              <sue-rate v-model:value="rateValue" allow-half />
              <br>
              <strong>* Note:</strong> Half star not implemented in RTL direction, it will be
              supported after
              <a href="" target="_blank" rel="noreferrer">rc-rate</a>
              implement rtl support.
            </sue-col>
            <sue-col :span="12">
              <sue-divider title-placement="start">
                Badge example
              </sue-divider>
              <sue-badge :count="badgeCount">
                <a href="#" class="head-example" />
              </sue-badge>
              <sue-space-compact>
                <sue-button @click="declineBadge">
                  <template #icon>
                    <Minus  />
                  </template>
                </sue-button>
                <sue-button @click="increaseBadge">
                  <template #icon>
                    <Plus  />
                  </template>
                </sue-button>
              </sue-space-compact>
              <div style="margin-top: 12px;">
                <sue-badge :dot="showBadge">
                  <a href="#" class="head-example" />
                </sue-badge>
                <sue-switch v-model:checked="showBadge" />
              </div>
            </sue-col>
          </sue-row>
        </sue-col>
      </sue-row>
      <br>
      <br>
      <sue-row>
        <sue-col :span="24">
          <sue-divider title-placement="start">
            Pagination example
          </sue-divider>
          <sue-pagination :default-current="3" :total="500" show-size-changer />
        </sue-col>
      </sue-row>
      <br>
      <sue-row>
        <sue-col :span="24">
          <sue-divider title-placement="start">
            Grid System example
          </sue-divider>
          <div class="grid-demo">
            <div class="code-box-demo">
              <p>
                <strong>* Note:</strong> Every calculation in RTL grid system is from right side
                (offset, push, etc.)
              </p>
              <sue-row>
                <sue-col :span="8">
                  col-8
                </sue-col>
                <sue-col :span="8" :offset="8">
                  col-8
                </sue-col>
              </sue-row>
              <sue-row>
                <sue-col :span="6" :offset="6">
                  col-6 col-offset-6
                </sue-col>
                <sue-col :span="6" :offset="6">
                  col-6 col-offset-6
                </sue-col>
              </sue-row>
              <sue-row>
                <sue-col :span="12" :offset="6">
                  col-12 col-offset-6
                </sue-col>
              </sue-row>
              <sue-row>
                <sue-col :span="18" :push="6">
                  col-18 col-push-6
                </sue-col>
                <sue-col :span="6" :pull="18">
                  col-6 col-pull-18
                </sue-col>
              </sue-row>
            </div>
          </div>
        </sue-col>
      </sue-row>
    </div>
  </sue-config-provider>
</template>

<style scoped>
:deep(.button-demo .sue-btn),
:deep(.button-demo .sue-btn-group) {
  margin-inline-end: 8px;
  margin-bottom: 12px;
}

:deep(.button-demo .sue-btn-group > .sue-btn),
:deep(.button-demo .sue-btn-group > span > .sue-btn) {
  margin-inline-end: 0;
  margin-inline-start: 0;
}

.head-example {
  display: inline-block;
  width: 42px;
  height: 42px;
  vertical-align: middle;
  background: #eee;
  border-radius: 4px;
}

:deep(.sue-badge:not(.sue-badge-not-a-wrapper)) {
  margin-inline-end: 20px;
}

:deep(.sue-badge-rtl:not(.sue-badge-not-a-wrapper)) {
  margin-inline-end: 0;
  margin-inline-start: 20px;
}
</style>
```
### 组件尺寸
修改默认组件尺寸。
```vue
<script setup lang="ts">
import type { ConfigProviderProps, TableProps } from '@w-sue/design-web-vue'
import { ref } from 'vue'

type SizeType = ConfigProviderProps['componentSize']

const componentSize = ref<SizeType>('small')

const columns: TableProps['columns'] = [
  { title: 'Name', dataIndex: 'name' },
  { title: 'Age', dataIndex: 'age' },
]

const dataSource = [
  { key: '1', name: 'John Brown', age: 32 },
  { key: '2', name: 'Jim Green', age: 42 },
  { key: '3', name: 'Joe Black', age: 32 },
]

const tabItems = [
  {
    label: 'Tab 1',
    key: '1',
    children: 'Content of Tab Pane 1',
  },
  {
    label: 'Tab 2',
    key: '2',
    children: 'Content of Tab Pane 2',
  },
  {
    label: 'Tab 3',
    key: '3',
    children: 'Content of Tab Pane 3',
  },
]
</script>

<template>
  <sue-radio-group v-model:value="componentSize">
    <sue-radio-button value="small">
      Small
    </sue-radio-button>
    <sue-radio-button value="medium">
      Medium
    </sue-radio-button>
    <sue-radio-button value="large">
      Large
    </sue-radio-button>
  </sue-radio-group>
  <sue-divider />
  <sue-config-provider :component-size="componentSize">
    <sue-space vertical :size="[0, 16]" style="width: 100%">
      <sue-input />
      <sue-tabs default-active-key="1" :items="tabItems" />
      <sue-input-search allow-clear />
      <sue-textarea allow-clear />
      <sue-select default-value="demo" :options="[{ value: 'demo' }]" />
      <sue-date-picker />
      <sue-range-picker />
      <sue-button>Button</sue-button>
      <sue-card title="Card">
        <sue-table :columns="columns" :data-source="dataSource" />
      </sue-card>
    </sue-space>
  </sue-config-provider>
</template>
```
### 主题
通过 `theme` 修改主题。
```vue
<script setup lang="ts">
import type { Color } from '@w-sue/design-web-vue'
import { computed, reactive } from 'vue'

interface ThemeData {
  borderRadius: number
  colorPrimary: string
  Button?: {
    colorPrimary: string
    algorithm?: boolean
  }
}

const formState = reactive<ThemeData>({
  borderRadius: 6,
  colorPrimary: '#1677ff',
  Button: {
    colorPrimary: '#00B96B',
    algorithm: false,
  },
})

const themeConfig = computed(() => ({
  token: {
    colorPrimary: formState.colorPrimary,
    borderRadius: formState.borderRadius,
  },
  components: {
    Button: {
      colorPrimary: formState.Button?.colorPrimary,
      algorithm: formState.Button?.algorithm,
    },
  },
}))

function handlePrimaryChange(color: Color) {
  formState.colorPrimary = color.toHexString()
}

function handleButtonColorChange(color: Color) {
  if (!formState.Button) {
    formState.Button = { colorPrimary: color.toHexString() }
    return
  }
  formState.Button.colorPrimary = color.toHexString()
}
</script>

<template>
  <div>
    <sue-config-provider :theme="themeConfig">
      <sue-space>
        <sue-input />
        <sue-button type="primary">
          Button
        </sue-button>
      </sue-space>
    </sue-config-provider>
    <sue-divider />
    <sue-form
      :model="formState"
      name="theme"
      :label-col="{ span: 4 }"
      :wrapper-col="{ span: 20 }"
    >
      <sue-form-item name="colorPrimary" label="Primary Color">
        <sue-color-picker :value="formState.colorPrimary" @change-complete="handlePrimaryChange" />
      </sue-form-item>
      <sue-form-item name="borderRadius" label="Border Radius">
        <sue-input-number v-model:value="formState.borderRadius" />
      </sue-form-item>
      <sue-form-item label="Button">
        <sue-form-item :name="['Button', 'algorithm']" label="algorithm" :label-col="{ span: 6 }">
          <sue-switch v-model:checked="formState.Button!.algorithm" />
        </sue-form-item>
        <sue-form-item :name="['Button', 'colorPrimary']" label="Primary Color" :label-col="{ span: 6 }">
          <sue-color-picker :value="formState.Button?.colorPrimary" @change-complete="handleButtonColorChange" />
        </sue-form-item>
      </sue-form-item>
      <sue-form-item name="submit" :wrapper-col="{ offset: 4, span: 20 }">
        <sue-button type="primary">
          Submit
        </sue-button>
      </sue-form-item>
    </sue-form>
  </div>
</template>
```
### 自定义波纹
波纹效果带来了灵动性，可以通过 `component` 判断来自哪个组件。
```vue
<script setup lang="ts">
import type { ConfigProviderProps } from '@w-sue/design-web-vue'

function createHolder(node: HTMLElement) {
  const { borderWidth } = getComputedStyle(node)
  const borderWidthNum = Number.parseInt(borderWidth, 10)

  const div = document.createElement('div')
  div.style.position = 'absolute'
  div.style.inset = `-${borderWidthNum}px`
  div.style.borderRadius = 'inherit'
  div.style.background = 'transparent'
  div.style.zIndex = '999'
  div.style.pointerEvents = 'none'
  div.style.overflow = 'hidden'
  node.appendChild(div)

  return div
}

function createDot(holder: HTMLElement, color: string, left: number, top: number, size = 0) {
  const dot = document.createElement('div')
  dot.style.position = 'absolute'
  dot.style.left = `${left}px`
  dot.style.top = `${top}px`
  dot.style.width = `${size}px`
  dot.style.height = `${size}px`
  dot.style.borderRadius = '50%'
  dot.style.background = color
  dot.style.transform = 'translate3d(-50%, -50%, 0)'
  dot.style.transition = 'all 1s ease-out'
  holder.appendChild(dot)
  return dot
}

type WaveConfig = NonNullable<ConfigProviderProps['wave']>

const showInsetEffect: WaveConfig['showEffect'] = (node: HTMLElement, { event, component }: { event: MouseEvent, component?: string }) => {
  if (component !== 'Button') {
    return
  }

  const holder = createHolder(node)
  const rect = holder.getBoundingClientRect()
  const left = event.clientX - rect.left
  const top = event.clientY - rect.top

  const dot = createDot(holder, 'rgba(255, 255, 255, 0.65)', left, top)

  requestAnimationFrame(() => {
    dot.ontransitionend = () => {
      holder.remove()
    }

    dot.style.width = '200px'
    dot.style.height = '200px'
    dot.style.opacity = '0'
  })
}

const showShakeEffect: WaveConfig['showEffect'] = (node: HTMLElement, { component }: { component?: string }) => {
  if (component !== 'Button') {
    return
  }

  const seq = [0, -15, 15, -5, 5, 0]
  const itv = 10
  let steps = 0

  const loop = () => {
    cancelAnimationFrame((node as any).effectTimeout)
    ;(node as any).effectTimeout = requestAnimationFrame(() => {
      const currentStep = Math.floor(steps / itv)
      const current = seq[currentStep]
      const next = seq[currentStep + 1]

      if (current === undefined || next === undefined || next === null) {
        node.style.transform = ''
        node.style.transition = ''
        return
      }

      const angle = current + ((next - current) / itv) * (steps % itv)

      node.style.transform = `rotate(${angle}deg)`
      node.style.transition = 'none'

      steps += 1
      loop()
    })
  }

  loop()
}

const configs: Array<{ name: string, wave: WaveConfig }> = [
  { name: 'Disabled', wave: { disabled: true } },
  { name: 'Default', wave: {} },
  { name: 'Inset', wave: { showEffect: showInsetEffect } },
  { name: 'Shake', wave: { showEffect: showShakeEffect } },
]
</script>

<template>
  <sue-flex gap="large" wrap>
    <sue-config-provider v-for="item in configs" :key="item.name" :wave="item.wave">
      <sue-button type="primary">
        {{ item.name }}
      </sue-button>
    </sue-config-provider>
  </sue-flex>
</template>
```
### 静态方法
使用 `holderRender` 给 `message` 、`modal` 、`notification` 静态方法设置 `Provider`
```vue
<script setup lang="ts">
import { CircleAlert } from '@lucide/vue'
import { StyleProvider } from '@w-sue/cssinjs'
import { App, ConfigProvider, message, Modal, notification } from '@w-sue/design-web-vue'
import { h, onBeforeUnmount, onMounted } from 'vue'

function holderRender(children: any) {
  return h(
    StyleProvider,
    { hashPriority: 'high' },
    () => h(
      ConfigProvider,
      { componentSize: 'small' },
      {
        default: () => h(App, { message: { maxCount: 1 }, notification: { maxCount: 1 } }, () => children),
      },
    ),
  )
}

onMounted(() => {
  ;(ConfigProvider as any).config({ holderRender })
})

onBeforeUnmount(() => {
  ;(ConfigProvider as any).config({ holderRender: undefined })
})

function showMessage() {
  message.info('This is a normal message')
}

function showNotification() {
  notification.open({
    title: 'Notification Title',
    description:
      'This is the content of the notification. This is the content of the notification. This is the content of the notification.',
  })
}

function showModal() {
  Modal.confirm({
    title: 'Do you want to delete these items?',
    icon: h(CircleAlert),
    content: 'Some descriptions',
  })
}
</script>

<template>
  <sue-space>
    <sue-button type="primary" @click="showMessage">
      message
    </sue-button>
    <sue-button type="primary" @click="showNotification">
      notification
    </sue-button>
    <sue-button type="primary" @click="showModal">
      Modal
    </sue-button>
  </sue-space>
</template>
```
### 获取配置
获取父级 `Provider` 的值。如 `DisabledContextProvider`、`SizeContextProvider`。
```vue
<script setup lang="ts">
import type { ConfigProviderProps } from '@w-sue/design-web-vue'
import { ref } from 'vue'
import ConfigDisplay from './use-config-display.vue'

type SizeType = ConfigProviderProps['componentSize']

const componentSize = ref<SizeType>('small')
const disabled = ref(true)
</script>

<template>
  <div>
    <sue-space>
      <sue-radio-group v-model:value="componentSize">
        <sue-radio-button value="small">
          Small
        </sue-radio-button>
        <sue-radio-button value="medium">
          Middle
        </sue-radio-button>
        <sue-radio-button value="large">
          Large
        </sue-radio-button>
      </sue-radio-group>
      <sue-checkbox v-model:checked="disabled">
        Form disabled
      </sue-checkbox>
    </sue-space>
    <sue-divider />
    <sue-config-provider :component-size="componentSize">
      <div class="example">
        <sue-form :disabled="disabled">
          <ConfigDisplay />
        </sue-form>
      </div>
    </sue-config-provider>
  </div>
</template>
```

<demo src="./demo/overlay-layers.vue">浮层范围</demo>

<demo src="./demo/workspace-theme.vue">工作区主题与设置导航</demo>
<demo src="./demo/native-dialog.vue">原生对话框中的下拉与反馈</demo>

品牌覆盖同时设置 `Button.primaryColor`、`primaryBg`、`primaryHoverBg` 和 `primaryActiveBg`。原生表单规则限定在原生控件上，并与 Sue 共享控件高度。

原生 `showModal()` 对话框内使用专用挂载节点。它与滚动区同级，下拉不受滚动裁切，反馈留在对话框内。Escape 先关下拉或最上层确认框，关闭后把焦点还给对应触发器。

## API

通用属性参考：[通用属性](/docs/vue/common-props)

### 属性 {#props}

| 属性 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| componentDisabled | 设置 Sue Design 组件禁用状态 | boolean | - | - |
| componentSize | 设置 Sue Design 组件大小 | `small` \| `medium` \| `large` | - | - |
| csp | 设置 [Content Security Policy](https://developer.mozilla.org/zh-CN/docs/Web/HTTP/CSP) 配置 | CSPConfig | - | - |
| direction | 设置文本展示方向。 [示例](#config-provider-demo-direction) | `ltr` \| `rtl` | `ltr` | - |
| getPopupContainer | 弹出框（Select, Tooltip, Menu 等等）渲染父节点，默认渲染到 body 上。 | `(trigger?: HTMLElement) => HTMLElement \| ShadowRoot` |  => document.body | - |
| getTargetContainer | 配置 Affix、Anchor 滚动监听容器。 | ` => HTMLElement \| Window \| ShadowRoot` |  => window | - |
| iconPrefixCls | 设置图标统一样式前缀 | string | `sueicon` | - |
| locale | 语言包配置，语言包可到 [Sue Design/locale](http://unpkg.com/Sue Design/locale/) 目录下寻找 | Locale | - | - |
| popupMatchSelectWidth | 下拉菜单和选择器同宽。默认将设置 `min-width`，当值小于选择框宽度时会被忽略。`false` 时会关闭虚拟滚动 | boolean \| number | - | - |
| popupOverflow | Select 类组件弹层展示逻辑，默认为可视区域滚动，可配置成滚动区域滚动 | `viewport` \| `scroll` | `viewport` | - |
| prefixCls | 设置统一样式前缀 | string | `sue` | - |
| renderEmpty | 自定义组件空状态。参考 [空状态](/components/empty-cn) | (componentName?: string) => VueNode | - | - |
| theme | 设置主题，参考 [定制主题](/docs/vue/customize-theme) | ThemeConfig | - | - |
| variant | 设置全局输入组件形态变体 | `outlined` \| `filled` \| `borderless` \| `underlined` | - | - |
| virtual | 设置 `false` 时关闭虚拟滚动 | boolean | - | - |

### 插槽 {#slots}

| 插槽 | 说明 | 类型 | 版本 |
| --- | --- | --- | --- |
| renderEmpty | 自定义组件空状态。参考 [空状态](/components/empty-cn) | (componentName?: string) => any | - |

### ConfigProvider.config {#config}

设置 `Modal`、`Message`、`Notification` 静态方法配置，只会对非 hooks 的静态方法调用生效。

```ts
import { App, ConfigProvider } from '@w-sue/design-web-vue'
import { h } from 'vue'

ConfigProvider.config({
  holderRender: children => h(
    ConfigProvider,
    {
      prefixCls: 'sue',
      iconPrefixCls: 'sueicon',
      theme: { token: { colorPrimary: 'red' } },
    },
     => h(App, null,  => children),
  ),
})
```

### useConfig {#useconfig}

获取父级 `Provider` 的值，如 `DisabledContextProvider`、`SizeContextProvider`。

```ts
import { useConfig } from '@w-sue/design-web-vue/config-provider/context'

const config = useConfig
const { componentDisabled, componentSize } = config.value
```

| 返回值 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| componentDisabled | Sue Design 组件禁用状态 | boolean | - | - |
| componentSize | Sue Design 组件大小状态 | `small` \| `medium` \| `large` | - | - |

### 组件配置 {#component-config}

| 参数 | 说明 | 类型 | 默认值 | 版本 |
| --- | --- | --- | --- | --- |
| affix | 设置 Affix 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| alert | 设置 Alert 组件的通用属性 | &#123; class?: string, style?: CSSProperties, closeIcon?: VueNode, successIcon?: VueNode, infoIcon?: VueNode, warningIcon?: VueNode, errorIcon?: VueNode &#125; | - | - |
| anchor | 设置 Anchor 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [AnchorStyleConfig["classes"]](/components/anchor-cn#semantic-dom), styles?: [AnchorStyleConfig["styles"]](/components/anchor-cn#semantic-dom) &#125; | - | - |
| avatar | 设置 Avatar 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| badge | 设置 Badge 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [BadgeProps["classes"]](/components/badge-cn#semantic-dom), styles?: [BadgeProps["styles"]](/components/badge-cn#semantic-dom) &#125; | - | - |
| breadcrumb | 设置 Breadcrumb 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [BreadcrumbConfig["classes"]](/components/breadcrumb-cn#semantic-dom), styles?: [BreadcrumbConfig["styles"]](/components/breadcrumb-cn#semantic-dom), separator?: VueNode, dropdownIcon?: VueNode &#125; | - | - |
| button | 设置 Button 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [ButtonProps["classes"]](/components/button-cn#semantic-dom), styles?: [ButtonProps["styles"]](/components/button-cn#semantic-dom), autoInsertSpace?: boolean, variant?: ButtonVariantType, color?: ButtonColorType, shape?: [ButtonProps["shape"]](/components/button#api) &#125; | - | - |
| calendar | 设置 Calendar 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [CalendarConfig["classes"]](/components/calendar-cn#semantic-dom), styles?: [CalendarConfig["styles"]](/components/calendar-cn#semantic-dom) &#125; | - | - |
| card | 设置 Card 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [CardProps["classes"]](/components/card-cn#semantic-dom), styles?: [CardProps["styles"]](/components/card-cn#semantic-dom) &#125; | - | - |
| cardMeta | 设置 Card.Meta 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [CardMetaProps["classes"]](/components/card-cn#semantic-dom), styles?: [CardMetaProps["styles"]](/components/card-cn#semantic-dom) &#125; | - | - |
| carousel | 设置 Carousel 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| cascader | 设置 Cascader 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| checkbox | 设置 Checkbox 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [CheckboxConfig["classes"]](/components/checkbox-cn#semantic-dom), styles?: [CheckboxConfig["styles"]](/components/checkbox-cn#semantic-dom) &#125; | - | - |
| collapse | 设置 Collapse 组件的通用属性 | &#123; class?: string, style?: CSSProperties, expandIcon?: (props) => VueNode, classes?: [CollapseProps["classes"]](/components/collapse-cn#semantic-dom), styles?: [CollapseProps["styles"]](/components/collapse-cn#semantic-dom) &#125; | - | - |
| colorPicker | 设置 ColorPicker 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [ColorPickerConfig["classes"]](/components/color-picker-cn#semantic-dom), styles?: [ColorPickerConfig["styles"]](/components/color-picker-cn#semantic-dom) &#125; | - | - |
| datePicker | 设置 DatePicker 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [DatePickerConfig["classes"]](/components/date-picker-cn#semantic-dom), styles?: [DatePickerConfig["styles"]](/components/date-picker-cn#semantic-dom) &#125; | - | - |
| rangePicker | 设置 RangePicker 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| descriptions | 设置 Descriptions 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [DescriptionsProps["classes"]](/components/descriptions-cn#semantic-dom), styles?: [DescriptionsProps["styles"]](/components/descriptions-cn#semantic-dom) &#125; | - | - |
| divider | 设置 Divider 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [DividerProps["classes"]](/components/divider-cn#semantic-dom), styles?: [DividerProps["styles"]](/components/divider-cn#semantic-dom) &#125; | - | - |
| drawer | 设置 Drawer 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [DrawerProps["classes"]](/components/drawer-cn#semantic-dom), styles?: [DrawerProps["styles"]](/components/drawer-cn#semantic-dom), closeIcon?: VueNode, closable?: [DrawerProps["closable"]](/components/drawer-cn#api) &#125; | - | - |
| dropdown | 设置 Dropdown 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [DropdownConfig["classes"]](/components/dropdown-cn#semantic-dom), styles?: [DropdownConfig["styles"]](/components/dropdown-cn#semantic-dom) &#125; | - | - |
| empty | 设置 Empty 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [EmptyProps["classes"]](/components/empty-cn#api), styles?: [EmptyProps["styles"]](/components/empty-cn#api), image?: VueNode &#125; | - | - |
| flex | 设置 Flex 组件的通用属性 | &#123; class?: string, style?: CSSProperties, vertical?: boolean &#125; | - | - |
| floatButton | 设置 FloatButton 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [FloatButtonProps["classes"]](/components/float-button-cn#semantic-dom), styles?: [FloatButtonProps["styles"]](/components/float-button-cn#semantic-dom), backTopIcon?: VueNode &#125; | - | - |
| floatButtonGroup | 设置 FloatButton.Group 组件的通用属性 | &#123; closeIcon?: VueNode, class?: string, style?: CSSProperties, classes?: [FloatButtonProps["classes"]](/components/float-button-cn#semantic-dom), styles?: [FloatButtonProps["styles"]](/components/float-button-cn#semantic-dom) &#125; | - | - |
| form | 设置 Form 组件的通用属性 | &#123; class?: string, style?: CSSProperties, validateMessages?: [ValidateMessages](/components/form-cn#validatemessages), requiredMark?: boolean \| `optional`, scrollToFirstError?: boolean \| [Options], classes?: [FormConfig["classes"]](/components/form-cn#semantic-dom), styles?: [FormConfig["styles"]](/components/form-cn#semantic-dom) &#125; | - | - |
| image | 设置 Image 组件的通用属性 | &#123; class?: string, style?: CSSProperties, preview?: &#123; closeIcon?: VueNode, classes?: [ImageConfig["classes"]](/components/image-cn#semantic-dom), styles?: [ImageConfig["styles"]](/components/image-cn#semantic-dom) &#125;, fallback?: string &#125; | - | - |
| input | 设置 Input 组件的通用属性 | &#123; autoComplete?: string, class?: string, style?: CSSProperties, classes?: [InputConfig["classes"]](/components/input-cn#semantic-input), styles?: [InputConfig["styles"]](/components/input-cn#semantic-input), allowClear?: boolean \| &#123; clearIcon?: VueNode &#125; &#125; | - | - |
| inputNumber | 设置 InputNumber 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [InputNumberConfig["classes"]](/components/input-number-cn#semantic-dom), styles?: [InputNumberConfig["styles"]](/components/input-number-cn#semantic-dom) &#125; | - | - |
| otp | 设置 OTP 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [OTPConfig["classes"]](/components/input-cn#semantic-otp), styles?: [OTPConfig["styles"]](/components/input-cn#semantic-otp) &#125; | - | - |
| inputSearch | 设置 Search 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [InputSearchConfig["classes"]](/components/input-cn#semantic-search), styles?: [InputSearchConfig["styles"]](/components/input-cn#semantic-search) &#125; | - | - |
| textArea | 设置 TextArea 组件的通用属性 | &#123; autoComplete?: string, class?: string, style?: CSSProperties, classes?: [TextAreaConfig["classes"]](/components/input-cn#semantic-textarea), styles?: [TextAreaConfig["styles"]](/components/input-cn#semantic-textarea), allowClear?: boolean \| &#123; clearIcon?: VueNode &#125; &#125; | - | - |
| layout | 设置 Layout 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| masonry | 设置 Masonry 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [MasonryProps["classes"]](/components/masonry#semantic-dom), styles?: [MasonryProps["styles"]](/components/masonry#semantic-dom) &#125; | - | - |
| menu | 设置 Menu 组件的通用属性 | &#123; class?: string, style?: CSSProperties, expandIcon?: VueNode \| (props) => VueNode &#125; | - | - |
| mentions | 设置 Mentions 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [MentionsConfig["classes"]](/components/mentions-cn#semantic-dom), styles?: [MentionsConfig["styles"]](/components/mentions-cn#semantic-dom) &#125; | - | - |
| message | 设置 Message 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [MessageConfig["classes"]](/components/message-cn#semantic-dom), styles?: [MessageConfig["styles"]](/components/message-cn#semantic-dom) &#125; | - | - |
| modal | 设置 Modal 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [ModalProps["classes"]](/components/modal-cn#semantic-dom), styles?: [ModalProps["styles"]](/components/modal-cn#semantic-dom), closeIcon?: VueNode &#125; | - | - |
| notification | 设置 Notification 组件的通用属性 | &#123; class?: string, style?: CSSProperties, closeIcon?: VueNode, classes?: [NotificationConfig["classes"]](/components/notification-cn#semantic-dom), styles?: [NotificationConfig["styles"]](/components/notification-cn#semantic-dom) &#125; | - | - |
| pagination | 设置 Pagination 组件的通用属性 | &#123; showSizeChanger?: boolean, totalBoundaryShowSizeChanger?: number, class?: string, style?: CSSProperties, classes?: [PaginationConfig["classes"]](/components/pagination-cn#semantic-dom), styles?: [PaginationConfig["styles"]](/components/pagination-cn#semantic-dom) &#125; | - | - |
| progress | 设置 Progress 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [ProgressConfig["classes"]](/components/progress#semantic-dom), styles?: [ProgressConfig["styles"]](/components/progress#semantic-dom) &#125; | - | - |
| radio | 设置 Radio 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [RadioConfig["classes"]](/components/radio-cn#semantic-dom), styles?: [RadioConfig["styles"]](/components/radio-cn#semantic-dom) &#125; | - | - |
| rate | 设置 Rate 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| ribbon | 设置 Ribbon 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [RibbonProps["classes"]](/components/badge-cn#semantic-dom), styles?: [RibbonProps["styles"]](/components/badge-cn#semantic-dom) &#125; | - | - |
| skeleton | 设置 Skeleton 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [SkeletonProps["classes"]](/components/skeleton-cn#semantic-dom), styles?: [SkeletonProps["styles"]](/components/skeleton-cn#semantic-dom) &#125; | - | - |
| segmented | 设置 Segmented 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [SegmentedProps["classes"]](/components/segmented-cn#semantic-dom), styles?: [SegmentedProps["styles"]](/components/segmented-cn#semantic-dom) &#125; | - | - |
| select | 设置 Select 组件的通用属性 | &#123; class?: string, showSearch?: boolean, style?: CSSProperties, classes?: [SelectConfig["classes"]](/components/select-cn#semantic-dom), styles?: [SelectConfig["styles"]](/components/select-cn#semantic-dom) &#125; | - | - |
| slider | 设置 Slider 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [SliderProps["classes"]](/components/slider-cn#semantic-dom), styles?: [SliderProps["styles"]](/components/slider-cn#semantic-dom) &#125; | - | - |
| switch | 设置 Switch 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [SwitchStyleConfig["classes"]](/components/switch-cn#semantic-dom), styles?: [SwitchStyleConfig["styles"]](/components/switch-cn#semantic-dom) &#125; | - | - |
| space | 设置 Space 的通用属性，参考 [Space](/components/space-cn) | &#123; size: `small` \| `middle` \| `large` \| `number`, class?: string, style?: CSSProperties, classes?: [SpaceProps["classes"]](/components/space-cn#semantic-dom), styles?: [SpaceProps["styles"]](/components/space-cn#semantic-dom) &#125; | - | - |
| splitter | 设置 Splitter 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [Splitter["classes"]](/components/splitter-cn#semantic-dom), styles?: [Splitter["styles"]](/components/splitter-cn#semantic-dom) &#125; | - | - |
| spin | 设置 Spin 组件的通用属性 | &#123; class?: string, style?: CSSProperties, indicator?: VueNode, classes?: [SpinConfig["classes"]](/components/spin-cn#semantic-dom), styles?: [SpinConfig["styles"]](/components/spin-cn#semantic-dom) &#125; | - | - |
| statistic | 设置 Statistic 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [StatisticProps["classes"]](/components/statistic-cn#semantic-dom), styles?: [StatisticProps["styles"]](/components/statistic-cn#semantic-dom) &#125; | - | - |
| table | 设置 Table 组件的通用属性 | &#123; class?: string, style?: CSSProperties, expandable?: &#123; expandIcon?: props => VueNode &#125;, classes?: [TableProps["classes"]](/components/table-cn#semantic-dom), styles?: [TableProps["styles"]](/components/table-cn#semantic-dom) &#125; | - | - |
| tabs | 设置 Tabs 组件的通用属性 | &#123; class?: string, style?: CSSProperties, indicator?: &#123; size?: GetIndicatorSize, align?: `start` \| `center` \| `end` &#125;, moreIcon?: VueNode, addIcon?: VueNode, removeIcon?: VueNode, classes?: [TabsConfig["classes"]](/components/tabs-cn#semantic-dom), styles?: [TabsConfig["styles"]](/components/tabs-cn#semantic-dom) &#125; | - | - |
| tag | 设置 Tag 组件的通用属性 | &#123; class?: string, style?: CSSProperties, closeIcon?: VueNode, classes?: [TagProps["classes"]](/components/tag-cn#semantic-dom), styles?: [TagProps["styles"]](/components/tag-cn#semantic-dom) &#125; | - | - |
| timeline | 设置 Timeline 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [TimelineConfig["classes"]](/components/timeline-cn#semantic-dom), styles?: [TimelineConfig["styles"]](/components/timeline-cn#semantic-dom) &#125; | - | - |
| timePicker | 设置 TimePicker 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [TimePickerConfig["classes"]](/components/time-picker-cn#semantic-dom), styles?: [TimePickerConfig["styles"]](/components/time-picker-cn#semantic-dom) &#125; | - | - |
| tour | 设置 Tour 组件的通用属性 | &#123; closeIcon?: VueNode, class?: string, style?: CSSProperties, classes?: [TourProps["classes"]](/components/tour-cn#semantic-dom), styles?: [TourProps["styles"]](/components/tour-cn#semantic-dom) &#125; | - | - |
| tooltip | 设置 Tooltip 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [Tooltip["classes"]](/components/tooltip-cn#semantic-dom), styles?: [Tooltip["styles"]](/components/tooltip-cn#semantic-dom), arrow: boolean \| &#123; pointAtCenter: boolean &#125;, unique?: boolean, trigger?: [Tooltip["trigger"]](/components/tooltip-cn#api) &#125; | - | - |
| popover | 设置 Popover 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [Popover["classes"]](/components/popover-cn#semantic-dom), styles?: [Popover["styles"]](/components/popover-cn#semantic-dom), arrow: boolean \| &#123; pointAtCenter: boolean &#125;, trigger?: [Popover["trigger"]](/components/popover-cn#api) &#125; | - | - |
| popconfirm | 设置 Popconfirm 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [Popconfirm["classes"]](/components/popconfirm-cn#semantic-dom), styles?: [Popconfirm["styles"]](/components/popconfirm-cn#semantic-dom), arrow: boolean \| &#123; pointAtCenter: boolean &#125;, trigger?: [Popconfirm["trigger"]](/components/popconfirm-cn#api) &#125; | - | - |
| qrcode | 设置 QRCode 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [QRCode["classes"]](/components/qr-code-cn#semantic-dom), styles?: [QRCode["styles"]](/components/qr-code-cn#semantic-dom) &#125; | - | - |
| transfer | 设置 Transfer 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [TransferConfig["classes"]](/components/transfer-cn#semantic-dom), styles?: [TransferConfig["styles"]](/components/transfer-cn#semantic-dom), selectionsIcon?: VueNode &#125; | - | - |
| tree | 设置 Tree 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [TreeConfig["classes"]](/components/tree-cn#semantic-dom), styles?: [TreeConfig["styles"]](/components/tree-cn#semantic-dom) &#125; | - | - |
| treeSelect | 设置 TreeSelect 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [TreeSelectConfig["classes"]](/components/tree-select-cn#semantic-dom), styles?: [TreeSelectConfig["styles"]](/components/tree-select-cn#semantic-dom), switcherIcon?: [TreeSelect["switcherIcon"]](/components/tree-select-cn#api) &#125; | - | - |
| editableText | 设置 EditableText 和 EditableParagraph 组件的通用属性 | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| upload | 设置 Upload 组件的通用属性 | &#123; class?: string, style?: CSSProperties, classes?: [UploadConfig["classes"]](/components/upload-cn#semantic-dom), styles?: [UploadConfig["styles"]](/components/upload-cn#semantic-dom), customRequest?: [Upload["customRequest"]](/components/upload#api) &#125; | - | - |
| wave | 设置水波纹特效 | &#123; disabled?: boolean, showEffect?: (node: HTMLElement, info: &#123; className, token, component &#125;) => void &#125; | - | - |

## FAQ

### 如何增加一个新的语言包？ {#faq-add-locale}

参考[《增加语言包》](/docs/vue/i18n)。

### 为什么时间类组件的国际化 locale 设置不生效？ {#faq-locale-not-work}

参考 FAQ [Date-related-components-locale-is-not-working?](/docs/vue/faq#为什么时间类组件的国际化-locale-设置不生效)

### 配置 `getPopupContainer` 导致 Modal 报错？ {#faq-get-popup-container}

相关 issue：<>

当如下全局设置 `getPopupContainer` 为触发节点的 parentNode 时，由于 Modal 的用法不存在 `triggerNode`，这样会导致 `triggerNode is undefined` 的报错，需要增加一个判断条件。

```diff
 <ConfigProvider
-  getPopupContainer={triggerNode => triggerNode.parentNode}
+  getPopupContainer={node => {
+    if (node) {
+      return node.parentNode
+    }
+    return document.body
+  }}
 >
   <App />
 </ConfigProvider>
```

### 为什么 `message.info`、`notification.open`、`Modal.confirm` 里的 VueNode 不能继承 ConfigProvider 的配置？ {#faq-message-inherit}

静态方法会创建独立实例，无法消费 ConfigProvider 上下文。请优先使用 hooks 或 App 提供的实例。

### Vite 生产环境下 locale 不生效？ {#faq-vite-locale-not-work}

相关 issue: [#39045]

Vite 生产模式下 cjs 默认导出需要使用 `enUS.default`。你可以直接从 `locale/` 入口引入，如 `import enUS from '@w-sue/design-web-vue/locale/en_US'`，保证开发和生产一致。

### `prefixCls` 的优先级（前者会被后者覆盖） {#faq-prefixcls-priority}

1. ConfigProvider.config 设置 prefixCls 为 prefix-1
2. ConfigProvider.config 设置 holderRender（内部包裹 ConfigProvider 并设置 prefix-2）
3. message.config 设置 prefixCls 为 prefix-3

## 浮层层级 {#overlay-layers}

浮层按所属范围和实际打开顺序动态分配，不按组件的固定 z-index 排序。全局基线 `zIndexPopupBase` 默认为 1000。同一范围内，首个 Select、Popover、Tooltip、Dropdown、Picker、菜单等面板为基线 +100，后续每次 +1；普通面板嵌套共用范围。Modal、Drawer、图片预览、Tour、全屏 Spin 在当前普通最高值上 +1000，并建立新范围。

例如：Select 1100 → Popover 1101 → 其他面板 1102 → Modal 2102 → Modal 内 Select 2202 → 内部面板 2203 → 新 Modal 3203。空栈首开 Modal 为 2000。

页面面板始终低于 Modal；之后打开的页面面板继续使用页面范围，例如 1103。未碰撞时已有层级不变；页面范围追上 Modal 时，整体抬高前景范围及其自动分配的后代。

Message、Notification 使用独立置顶序列；内容中打开的面板继承置顶范围。只在实际打开时登记，关闭动画结束后释放。关闭不压缩其他显示中的层级；全部关闭后恢复基线，内容更新和定位不占新层、不重建内容。

显式 `zIndex`（包括 0）保持绝对覆盖语义，可覆盖自动优先级。组件 `zIndexPopup` 样式 token 是 CSS 后备值，不代表动态分配的最终层级。`getPopupContainer` / `getContainer` 只改变 DOM 挂载位置，仍受容器的 overflow 和 CSS 层叠上下文约束。
