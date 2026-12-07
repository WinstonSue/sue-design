# ConfigProvider

## When To Use

Provide global configuration for components, such as locale, direction, size, theme, or wave effect.

## Usage

This component provides a configuration to all Vue components underneath itself via provide/inject.

```vue
<template>
  <sue-config-provider direction="rtl">
    <App />
  </sue-config-provider>
</template>
```

### Content Security Policy {#csp}

Some components use dynamic style to support wave effect. You can config `csp` prop if Content Security Policy (CSP) is enabled:

```vue
<template>
  <sue-config-provider :csp="{ nonce: 'YourNonceCode' }">
    <sue-button>My Button</sue-button>
  </sue-config-provider>
</template>
```

## Examples

### Locale
Components which need localization support are listed here, you can toggle the language in the demo.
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
### Direction
Components which support rtl direction are listed here, you can toggle the direction in the demo.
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
### Component size
Config component size globally.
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
### Theme
Modify theme by `theme` prop.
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
### Custom Wave
Wave effect brings dynamic. Use `component` to determine which component uses it.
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
### Static function
Use `holderRender` to set the `Provider` for the static methods `message`,`modal`,`notification`.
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
### useConfig
Get the value of the parent `Provider`. Such as `DisabledContextProvider`, `SizeContextProvider`.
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

<demo src="./demo/overlay-layers.vue">Overlay scopes</demo>

<demo src="./demo/workspace-theme.vue">Workspace theme and settings navigation</demo>
<demo src="./demo/native-dialog.vue">Dropdowns and feedback in a native dialog</demo>

Set `Button.primaryColor`, `primaryBg`, `primaryHoverBg`, and `primaryActiveBg` together for a brand theme. Scope existing form rules to native controls and use the same control height for native and Sue controls.

With `showModal()`, mount popups and feedback inside the dialog in a sibling of the scrolling body. Escape dismisses the dropdown or frontmost confirmation first and focus returns to the corresponding trigger.

## API

Common props ref：[Common props](/docs/vue/common-props)

### Props

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| componentDisabled | Config Sue Design component `disabled` | boolean | - | - |
| componentSize | Config Sue Design component size | `small` \| `medium` \| `large` | - | - |
| csp | Set [Content Security Policy](https://developer.mozilla.org/en-US/docs/Web/HTTP/CSP) config | CSPConfig | - | - |
| direction | Set direction of layout. See [demo](#config-provider-demo-direction) | `ltr` \| `rtl` | `ltr` | - |
| getPopupContainer | To set the container of the popup element. The default is to create a `div` element in `body` | `(trigger?: HTMLElement) => HTMLElement \| ShadowRoot` |  => document.body | - |
| getTargetContainer | Config Affix, Anchor scroll target container | ` => HTMLElement \| Window \| ShadowRoot` |  => window | - |
| iconPrefixCls | Set icon prefix className | string | `sueicon` | - |
| locale | Language package setting, you can find the packages in [Sue Design/locale](http://unpkg.com/Sue Design/locale/) | Locale | - | - |
| popupMatchSelectWidth | Determine whether the dropdown menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \| number | - | - |
| popupOverflow | Select like component popup logic. Can set to show in viewport or follow window scroll | `viewport` \| `scroll` | `viewport` | - |
| prefixCls | Set prefix className | string | `sue` | - |
| renderEmpty | Set empty content of components. Ref [Empty](/components/empty/) | (componentName?: string) => VueNode | - | - |
| theme | Set theme, ref [Customize Theme](/docs/vue/customize-theme) | ThemeConfig | - | - |
| variant | Set variant of data entry components | `outlined` \| `filled` \| `borderless` \| `underlined` | - | - |
| virtual | Disable virtual scroll when set to `false` | boolean | - | - |

### Slots

| Slot | Description | Type | Version |
| --- | --- | --- | --- |
| renderEmpty | Set empty content of components. Ref [Empty](/components/empty/) | (componentName?: string) => any | - |

### ConfigProvider.config {#config}

Setting `Modal`, `Message`, `Notification` static config. Not work on hooks.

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

Get the value of the parent `Provider`, such as `DisabledContextProvider`, `SizeContextProvider`.

```ts
import { useConfig } from '@w-sue/design-web-vue/config-provider/context'

const config = useConfig
const { componentDisabled, componentSize } = config.value
```

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| componentDisabled | Sue Design component disabled state | boolean | - | - |
| componentSize | Sue Design component size state | `small` \| `medium` \| `large` | - | - |

### Component Config

| Property | Description | Type | Default | Version |
| --- | --- | --- | --- | --- |
| affix | Set Affix common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| alert | Set Alert common props | &#123; class?: string, style?: CSSProperties, closeIcon?: VueNode, successIcon?: VueNode, infoIcon?: VueNode, warningIcon?: VueNode, errorIcon?: VueNode &#125; | - | - |
| anchor | Set Anchor common props | &#123; class?: string, style?: CSSProperties, classes?: [AnchorStyleConfig["classes"]](/components/anchor#semantic-dom), styles?: [AnchorStyleConfig["styles"]](/components/anchor#semantic-dom) &#125; | - | - |
| avatar | Set Avatar common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| badge | Set Badge common props | &#123; class?: string, style?: CSSProperties, classes?: [BadgeProps["classes"]](/components/badge#semantic-dom), styles?: [BadgeProps["styles"]](/components/badge#semantic-dom) &#125; | - | - |
| breadcrumb | Set Breadcrumb common props | &#123; class?: string, style?: CSSProperties, classes?: [BreadcrumbConfig["classes"]](/components/breadcrumb#semantic-dom), styles?: [BreadcrumbConfig["styles"]](/components/breadcrumb#semantic-dom), separator?: VueNode, dropdownIcon?: VueNode &#125; | - | - |
| button | Set Button common props | &#123; class?: string, style?: CSSProperties, classes?: [ButtonProps["classes"]](/components/button#semantic-dom), styles?: [ButtonProps["styles"]](/components/button#semantic-dom), autoInsertSpace?: boolean, variant?: ButtonVariantType, color?: ButtonColorType, shape?: [ButtonProps["shape"]](/components/button#api) &#125; | - | - |
| card | Set Card common props | &#123; class?: string, style?: CSSProperties, classes?: [CardProps["classes"]](/components/card#semantic-dom), styles?: [CardProps["styles"]](/components/card#semantic-dom) &#125; | - | - |
| cardMeta | Set Card.Meta common props | &#123; class?: string, style?: CSSProperties, classes?: [CardMetaProps["classes"]](/components/card#semantic-dom), styles?: [CardMetaProps["styles"]](/components/card#semantic-dom) &#125; | - | - |
| calendar | Set Calendar common props | &#123; class?: string, style?: CSSProperties, classes?: [CalendarConfig["classes"]](/components/calendar#semantic-dom), styles?: [CalendarConfig["styles"]](/components/calendar#semantic-dom) &#125; | - | - |
| carousel | Set Carousel common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| cascader | Set Cascader common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| checkbox | Set Checkbox common props | &#123; class?: string, style?: CSSProperties, classes?: [CheckboxConfig["classes"]](/components/checkbox#semantic-dom), styles?: [CheckboxConfig["styles"]](/components/checkbox#semantic-dom) &#125; | - | - |
| collapse | Set Collapse common props | &#123; class?: string, style?: CSSProperties, expandIcon?: (props) => VueNode, classes?: [CollapseProps["classes"]](/components/collapse#semantic-dom), styles?: [CollapseProps["styles"]](/components/collapse#semantic-dom) &#125; | - | - |
| colorPicker | Set ColorPicker common props | &#123; class?: string, style?: CSSProperties, classes?: [ColorPickerConfig["classes"]](/components/color-picker#semantic-dom), styles?: [ColorPickerConfig["styles"]](/components/color-picker#semantic-dom) &#125; | - | - |
| datePicker | Set DatePicker common props | &#123; class?: string, style?: CSSProperties, classes?: [DatePickerConfig["classes"]](/components/date-picker#semantic-dom), styles?: [DatePickerConfig["styles"]](/components/date-picker#semantic-dom) &#125; | - | - |
| rangePicker | Set RangePicker common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| descriptions | Set Descriptions common props | &#123; class?: string, style?: CSSProperties, classes?: [DescriptionsProps["classes"]](/components/descriptions#semantic-dom), styles?: [DescriptionsProps["styles"]](/components/descriptions#semantic-dom) &#125; | - | - |
| divider | Set Divider common props | &#123; class?: string, style?: CSSProperties, classes?: [DividerProps["classes"]](/components/divider#semantic-dom), styles?: [DividerProps["styles"]](/components/divider#semantic-dom) &#125; | - | - |
| drawer | Set Drawer common props | &#123; class?: string, style?: CSSProperties, classes?: [DrawerProps["classes"]](/components/drawer#semantic-dom), styles?: [DrawerProps["styles"]](/components/drawer#semantic-dom), closeIcon?: VueNode, closable?: [DrawerProps["closable"]](/components/drawer#api) &#125; | - | - |
| dropdown | Set Dropdown common props | &#123; class?: string, style?: CSSProperties, classes?: [DropdownConfig["classes"]](/components/dropdown#semantic-dom), styles?: [DropdownConfig["styles"]](/components/dropdown#semantic-dom) &#125; | - | - |
| empty | Set Empty common props | &#123; class?: string, style?: CSSProperties, classes?: [EmptyProps["classes"]](/components/empty#api), styles?: [EmptyProps["styles"]](/components/empty#api), image?: VueNode &#125; | - | - |
| flex | Set Flex common props | &#123; class?: string, style?: CSSProperties, vertical?: boolean &#125; | - | - |
| floatButton | Set FloatButton common props | &#123; class?: string, style?: CSSProperties, classes?: [FloatButtonProps["classes"]](/components/float-button#semantic-dom), styles?: [FloatButtonProps["styles"]](/components/float-button#semantic-dom), backTopIcon?: VueNode &#125; | - | - |
| floatButtonGroup | Set FloatButton.Group common props | &#123; closeIcon?: VueNode, class?: string, style?: CSSProperties, classes?: [FloatButtonProps["classes"]](/components/float-button#semantic-dom), styles?: [FloatButtonProps["styles"]](/components/float-button#semantic-dom) &#125; | - | - |
| form | Set Form common props | &#123; class?: string, style?: CSSProperties, validateMessages?: [ValidateMessages](/components/form#validatemessages), requiredMark?: boolean \| `optional`, scrollToFirstError?: boolean \| [Options], classes?: [FormConfig["classes"]](/components/form#semantic-dom), styles?: [FormConfig["styles"]](/components/form#semantic-dom) &#125; | - | - |
| image | Set Image common props | &#123; class?: string, style?: CSSProperties, preview?: &#123; closeIcon?: VueNode, classes?: [ImageConfig["classes"]](/components/image#semantic-dom), styles?: [ImageConfig["styles"]](/components/image#semantic-dom) &#125;, fallback?: string &#125; | - | - |
| input | Set Input common props | &#123; autoComplete?: string, class?: string, style?: CSSProperties, classes?: [InputConfig["classes"]](/components/input#semantic-input), styles?: [InputConfig["styles"]](/components/input#semantic-input), allowClear?: boolean \| &#123; clearIcon?: VueNode &#125; &#125; | - | - |
| inputNumber | Set InputNumber common props | &#123; class?: string, style?: CSSProperties, classes?: [InputNumberConfig["classes"]](/components/input-number#semantic-dom), styles?: [InputNumberConfig["styles"]](/components/input-number#semantic-dom) &#125; | - | - |
| otp | Set OTP common props | &#123; class?: string, style?: CSSProperties, classes?: [OTPConfig["classes"]](/components/input#semantic-otp), styles?: [OTPConfig["styles"]](/components/input#semantic-otp) &#125; | - | - |
| inputSearch | Set Search common props | &#123; class?: string, style?: CSSProperties, classes?: [InputSearchConfig["classes"]](/components/input#semantic-search), styles?: [InputSearchConfig["styles"]](/components/input#semantic-search) &#125; | - | - |
| textArea | Set TextArea common props | &#123; autoComplete?: string, class?: string, style?: CSSProperties, classes?: [TextAreaConfig["classes"]](/components/input#semantic-textarea), styles?: [TextAreaConfig["styles"]](/components/input#semantic-textarea), allowClear?: boolean \| &#123; clearIcon?: VueNode &#125; &#125; | - | - |
| layout | Set Layout common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| masonry | Set Masonry common props | &#123; class?: string, style?: CSSProperties, classes?: [MasonryProps["classes"]](/components/masonry#semantic-dom), styles?: [MasonryProps["styles"]](/components/masonry#semantic-dom) &#125; | - | - |
| menu | Set Menu common props | &#123; class?: string, style?: CSSProperties, expandIcon?: VueNode \| (props) => VueNode &#125; | - | - |
| mentions | Set Mentions common props | &#123; class?: string, style?: CSSProperties, classes?: [MentionsConfig["classes"]](/components/mentions#semantic-dom), styles?: [MentionsConfig["styles"]](/components/mentions#semantic-dom) &#125; | - | - |
| message | Set Message common props | &#123; class?: string, style?: CSSProperties, classes?: [MessageConfig["classes"]](/components/message#semantic-dom), styles?: [MessageConfig["styles"]](/components/message#semantic-dom) &#125; | - | - |
| modal | Set Modal common props | &#123; class?: string, style?: CSSProperties, classes?: [ModalProps["classes"]](/components/modal#semantic-dom), styles?: [ModalProps["styles"]](/components/modal#semantic-dom), closeIcon?: VueNode &#125; | - | - |
| notification | Set Notification common props | &#123; class?: string, style?: CSSProperties, closeIcon?: VueNode, classes?: [NotificationConfig["classes"]](/components/notification#semantic-dom), styles?: [NotificationConfig["styles"]](/components/notification#semantic-dom) &#125; | - | - |
| pagination | Set Pagination common props | &#123; showSizeChanger?: boolean, totalBoundaryShowSizeChanger?: number, class?: string, style?: CSSProperties, classes?: [PaginationConfig["classes"]](/components/pagination#semantic-dom), styles?: [PaginationConfig["styles"]](/components/pagination#semantic-dom) &#125; | - | - |
| progress | Set Progress common props | &#123; class?: string, style?: CSSProperties, classes?: [ProgressConfig["classes"]](/components/progress#semantic-dom), styles?: [ProgressConfig["styles"]](/components/progress#semantic-dom) &#125; | - | - |
| radio | Set Radio common props | &#123; class?: string, style?: CSSProperties, classes?: [RadioConfig["classes"]](/components/radio#semantic-dom), styles?: [RadioConfig["styles"]](/components/radio#semantic-dom) &#125; | - | - |
| rate | Set Rate common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| ribbon | Set Ribbon common props | &#123; class?: string, style?: CSSProperties, classes?: [RibbonProps["classes"]](/components/badge#semantic-dom), styles?: [RibbonProps["styles"]](/components/badge#semantic-dom) &#125; | - | - |
| skeleton | Set Skeleton common props | &#123; class?: string, style?: CSSProperties, classes?: [SkeletonProps["classes"]](/components/skeleton#semantic-dom), styles?: [SkeletonProps["styles"]](/components/skeleton#semantic-dom) &#125; | - | - |
| segmented | Set Segmented common props | &#123; class?: string, style?: CSSProperties, classes?: [SegmentedProps["classes"]](/components/segmented#semantic-dom), styles?: [SegmentedProps["styles"]](/components/segmented#semantic-dom) &#125; | - | - |
| select | Set Select common props | &#123; class?: string, showSearch?: boolean, style?: CSSProperties, classes?: [SelectConfig["classes"]](/components/select#semantic-dom), styles?: [SelectConfig["styles"]](/components/select#semantic-dom) &#125; | - | - |
| slider | Set Slider common props | &#123; class?: string, style?: CSSProperties, classes?: [SliderProps["classes"]](/components/slider#semantic-dom), styles?: [SliderProps["styles"]](/components/slider#semantic-dom) &#125; | - | - |
| switch | Set Switch common props | &#123; class?: string, style?: CSSProperties, classes?: [SwitchStyleConfig["classes"]](/components/switch#semantic-dom), styles?: [SwitchStyleConfig["styles"]](/components/switch#semantic-dom) &#125; | - | - |
| space | Set Space common props, ref [Space](/components/space) | &#123; size: `small` \| `middle` \| `large` \| `number`, class?: string, style?: CSSProperties, classes?: [SpaceProps["classes"]](/components/space#semantic-dom), styles?: [SpaceProps["styles"]](/components/space#semantic-dom) &#125; | - | - |
| splitter | Set Splitter common props | &#123; class?: string, style?: CSSProperties, classes?: [Splitter["classes"]](/components/splitter#semantic-dom), styles?: [Splitter["styles"]](/components/splitter#semantic-dom) &#125; | - | - |
| spin | Set Spin common props | &#123; class?: string, style?: CSSProperties, indicator?: VueNode, classes?: [SpinConfig["classes"]](/components/spin#semantic-dom), styles?: [SpinConfig["styles"]](/components/spin#semantic-dom) &#125; | - | - |
| statistic | Set Statistic common props | &#123; class?: string, style?: CSSProperties, classes?: [StatisticProps["classes"]](/components/statistic#semantic-dom), styles?: [StatisticProps["styles"]](/components/statistic#semantic-dom) &#125; | - | - |
| table | Set Table common props | &#123; class?: string, style?: CSSProperties, expandable?: &#123; expandIcon?: props => VueNode &#125;, classes?: [TableProps["classes"]](/components/table#semantic-dom), styles?: [TableProps["styles"]](/components/table#semantic-dom) &#125; | - | - |
| tabs | Set Tabs common props | &#123; class?: string, style?: CSSProperties, indicator?: &#123; size?: GetIndicatorSize, align?: `start` \| `center` \| `end` &#125;, moreIcon?: VueNode, addIcon?: VueNode, removeIcon?: VueNode, classes?: [TabsConfig["classes"]](/components/tabs#semantic-dom), styles?: [TabsConfig["styles"]](/components/tabs#semantic-dom) &#125; | - | - |
| tag | Set Tag common props | &#123; class?: string, style?: CSSProperties, closeIcon?: VueNode, classes?: [TagProps["classes"]](/components/tag#semantic-dom), styles?: [TagProps["styles"]](/components/tag#semantic-dom) &#125; | - | - |
| timeline | Set Timeline common props | &#123; class?: string, style?: CSSProperties, classes?: [TimelineConfig["classes"]](/components/timeline#semantic-dom), styles?: [TimelineConfig["styles"]](/components/timeline#semantic-dom) &#125; | - | - |
| timePicker | Set TimePicker common props | &#123; class?: string, style?: CSSProperties, classes?: [TimePickerConfig["classes"]](/components/time-picker#semantic-dom), styles?: [TimePickerConfig["styles"]](/components/time-picker#semantic-dom) &#125; | - | - |
| tour | Set Tour common props | &#123; closeIcon?: VueNode, class?: string, style?: CSSProperties, classes?: [TourProps["classes"]](/components/tour#semantic-dom), styles?: [TourProps["styles"]](/components/tour#semantic-dom) &#125; | - | - |
| tooltip | Set Tooltip common props | &#123; class?: string, style?: CSSProperties, classes?: [Tooltip["classes"]](/components/tooltip#semantic-dom), styles?: [Tooltip["styles"]](/components/tooltip#semantic-dom), arrow: boolean \| &#123; pointAtCenter: boolean &#125;, unique?: boolean, trigger?: [Tooltip["trigger"]](/components/tooltip#api) &#125; | - | - |
| popover | Set Popover common props | &#123; class?: string, style?: CSSProperties, classes?: [Popover["classes"]](/components/popover#semantic-dom), styles?: [Popover["styles"]](/components/popover#semantic-dom), arrow: boolean \| &#123; pointAtCenter: boolean &#125;, trigger?: [Popover["trigger"]](/components/popover#api) &#125; | - | - |
| popconfirm | Set Popconfirm common props | &#123; class?: string, style?: CSSProperties, classes?: [Popconfirm["classes"]](/components/popconfirm#semantic-dom), styles?: [Popconfirm["styles"]](/components/popconfirm#semantic-dom), arrow: boolean \| &#123; pointAtCenter: boolean &#125;, trigger?: [Popconfirm["trigger"]](/components/popconfirm#api) &#125; | - | - |
| qrcode | Set QRCode common props | &#123; class?: string, style?: CSSProperties, classes?: [QRCode["classes"]](/components/qr-code#semantic-dom), styles?: [QRCode["styles"]](/components/qr-code#semantic-dom) &#125; | - | - |
| transfer | Set Transfer common props | &#123; class?: string, style?: CSSProperties, classes?: [TransferConfig["classes"]](/components/transfer#semantic-dom), styles?: [TransferConfig["styles"]](/components/transfer#semantic-dom), selectionsIcon?: VueNode &#125; | - | - |
| tree | Set Tree common props | &#123; class?: string, style?: CSSProperties, classes?: [TreeConfig["classes"]](/components/tree#semantic-dom), styles?: [TreeConfig["styles"]](/components/tree#semantic-dom) &#125; | - | - |
| treeSelect | Set TreeSelect common props | &#123; class?: string, style?: CSSProperties, classes?: [TreeSelectConfig["classes"]](/components/tree-select#semantic-dom), styles?: [TreeSelectConfig["styles"]](/components/tree-select#semantic-dom), switcherIcon?: [TreeSelect["switcherIcon"]](/components/tree-select#api) &#125; | - | - |
| editableText | Set EditableText and EditableParagraph common props | &#123; class?: string, style?: CSSProperties &#125; | - | - |
| upload | Set Upload common props | &#123; class?: string, style?: CSSProperties, classes?: [UploadConfig["classes"]](/components/upload#semantic-dom), styles?: [UploadConfig["styles"]](/components/upload#semantic-dom), customRequest?: [Upload["customRequest"]](/components/upload#api) &#125; | - | - |
| wave | Config wave effect | &#123; disabled?: boolean, showEffect?: (node: HTMLElement, info: &#123; className, token, component &#125;) => void &#125; | - | - |

## FAQ

### How to contribute a new language? {#faq-add-locale}

See [Adding new language](/docs/vue/i18n).

### Date-related components locale is not working? {#faq-locale-not-work}

See FAQ [Date-related-components-locale-is-not-working?](/docs/vue/faq#date-related-components-locale-is-not-working)

### Modal throw error when setting `getPopupContainer`? {#faq-get-popup-container}

Related issue: <>

When you config `getPopupContainer` to parentNode globally, Modal will throw error of `triggerNode is undefined` because it did not have a triggerNode. You can try the fix below.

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

### Why can't ConfigProvider props (like `prefixCls` and `theme`) affect VueNode inside `message.info`, `notification.open`, `Modal.confirm`? {#faq-message-inherit}

Static methods create independent instances which cannot consume ConfigProvider context. Please prefer the hooks or App-provided instances.

### Locale is not working with Vite in production mode? {#faq-vite-locale-not-work}

Related issue: [#39045]

In production mode of Vite, default exports from cjs file should be used like this: `enUS.default`. So you can directly import locale from `es/` directory like `import enUS from '@w-sue/design-web-vue/locale/en_US'` to make dev and production have the same behavior.

### `prefixCls` priority(The former is covered by the latter) {#faq-prefixcls-priority}

1. ConfigProvider.config with prefixCls = prefix-1
2. ConfigProvider.config with holderRender (wraps ConfigProvider prefix-2)
3. message.config with prefixCls = prefix-3

## Overlay layers {#overlay-layers}

Layers are allocated by ownership and actual opens, rather than fixed component z-indexes. The global `zIndexPopupBase` defaults to 1000. Within a scope, the first Select, Popover, Tooltip, Dropdown, Picker or menu panel starts at its anchor +100; later panels advance by 1. Nested ordinary panels share that scope. Modal, Drawer, image preview, Tour and fullscreen Spin add 1000 above the current ordinary maximum and establish a new scope.

Example: Select 1100 → Popover 1101 → another panel 1102 → Modal 2102 → its Select 2202 → its next panel 2203 → another Modal 3203. The first Modal in an empty stack starts at 2000.

Page panels remain below Modals. A late page panel continues its page sequence, for example 1103. Existing values remain stable until a lower scope reaches a foreground scope; that scope and its automatically allocated descendants then move upward together.

Message and Notification use an independent top sequence. Panels opened inside their content inherit this priority. Layers register on actual opens and release after exit animations. Closing does not compact other visible layers; an empty stack resets to its baseline. Content updates and alignment neither allocate layers nor remount content.

Explicit `zIndex`, including 0, remains an absolute override and can override automatic priority. Component `zIndexPopup` style tokens are CSS fallbacks, not the final dynamic layer. Custom `getPopupContainer` / `getContainer` targets retain their overflow and CSS stacking-context constraints.
