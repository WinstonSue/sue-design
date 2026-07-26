<docs lang="zh-CN">
这里列出了支持 `rtl` 方向的组件，您可以在演示中切换方向。
</docs>

<docs lang="en-US">
Components which support rtl direction are listed here, you can toggle the direction in the demo.
</docs>

<script setup lang="ts">
import type { ConfigProviderProps, TreeDataNode, TreeSelectEmits } from '@sue/design-web-vue'
import {
  DownloadOutlined,
  LeftOutlined,
  MinusOutlined,
  PlusOutlined,
  RightOutlined,
  SearchOutlined,
  SmileOutlined,
} from '@sue/design-web-vue'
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
    <yc-radio-group v-model:value="direction">
      <yc-radio-button value="ltr">
        LTR
      </yc-radio-button>
      <yc-radio-button value="rtl">
        RTL
      </yc-radio-button>
    </yc-radio-group>
  </div>
  <yc-config-provider :direction="direction">
    <div class="direction-components">
      <yc-row>
        <yc-col :span="24">
          <yc-divider title-placement="start">
            Cascader example
          </yc-divider>
          <yc-cascader
            :options="cascaderOptions"
            placeholder="یک مورد انتخاب کنید"
            :placement="placement"
            @change="onCascaderChange"
          >
            <template #suffixIcon>
              <SearchOutlined />
            </template>
          </yc-cascader>
          &nbsp;&nbsp;&nbsp;&nbsp;With search:&nbsp;&nbsp;
          <yc-cascader
            :options="cascaderOptions"
            placeholder="Select an item"
            :placement="placement"
            :show-search="{ filter: cascaderFilter } as any"
            @change="onCascaderChange"
          >
            <template #suffixIcon>
              <SmileOutlined />
            </template>
          </yc-cascader>
        </yc-col>
      </yc-row>
      <br>
      <yc-row>
        <yc-col :span="12">
          <yc-divider title-placement="start">
            Switch example
          </yc-divider>
          &nbsp;&nbsp;
          <yc-switch default-checked />
          &nbsp;&nbsp;
          <yc-switch default-checked loading />
          &nbsp;&nbsp;
          <yc-switch loading size="small" />
        </yc-col>
        <yc-col :span="12">
          <yc-divider title-placement="start">
            Radio Group example
          </yc-divider>
          <yc-radio-group default-value="c" button-style="solid">
            <yc-radio-button value="a">
              تهران
            </yc-radio-button>
            <yc-radio-button value="b" disabled>
              اصفهان
            </yc-radio-button>
            <yc-radio-button value="c">
              فارس
            </yc-radio-button>
            <yc-radio-button value="d">
              خوزستان
            </yc-radio-button>
          </yc-radio-group>
        </yc-col>
      </yc-row>
      <br>
      <yc-row>
        <yc-col :span="12">
          <yc-divider title-placement="start">
            Button example
          </yc-divider>
          <div class="button-demo">
            <yc-button type="primary">
              <template #icon>
                <DownloadOutlined />
              </template>
            </yc-button>
            <yc-button type="primary" shape="circle">
              <template #icon>
                <DownloadOutlined />
              </template>
            </yc-button>
            <yc-button type="primary" shape="round">
              <template #icon>
                <DownloadOutlined />
              </template>
            </yc-button>
            <yc-button type="primary" shape="round">
              <template #icon>
                <DownloadOutlined />
              </template>
              Download
            </yc-button>
            <yc-button type="primary">
              <template #icon>
                <DownloadOutlined />
              </template>
              Download
            </yc-button>
            <br>
            <yc-space-compact>
              <yc-button type="primary">
                <template #icon>
                  <LeftOutlined />
                </template>
                Backward
              </yc-button>
              <yc-button type="primary" icon-placement="end">
                <template #icon>
                  <RightOutlined />
                </template>
                Forward
              </yc-button>
            </yc-space-compact>
            <yc-button type="primary" loading>
              Loading
            </yc-button>
            <yc-button type="primary" size="small" loading>
              Loading
            </yc-button>
          </div>
        </yc-col>
        <yc-col :span="12">
          <yc-divider title-placement="start">
            Tree example
          </yc-divider>
          <yc-tree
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
          </yc-tree>
        </yc-col>
      </yc-row>
      <br>
      <yc-row>
        <yc-col :span="24">
          <yc-divider title-placement="start">
            Input (Space.Compact) example
          </yc-divider>
          <yc-space-compact size="large">
            <yc-input style="width: 120px" default-value="0571" />
            <yc-input style="width: 200px" default-value="26888888" />
          </yc-space-compact>
          <br>
          <yc-space-compact>
            <yc-input style="width: 20%" default-value="0571" />
            <yc-input style="width: 30%" default-value="26888888" />
          </yc-space-compact>
          <br>
          <yc-space-compact>
            <yc-select
              default-value="Option1"
              :options="[
                { label: 'Option1', value: 'Option1' },
                { label: 'Option2', value: 'Option2' },
              ]"
            />
            <yc-input style="width: 50%" default-value="input content" />
            <yc-input-number />
          </yc-space-compact>
          <br>
          <yc-input-search placeholder="input search text" enter-button="Search" size="large" />
          <br>
          <br>
          <div style="margin-bottom: 16px">
            <yc-space-compact>
              <yc-select
                default-value="Http://"
                style="width: 90px"
                :options="[
                  { label: 'Http://', value: 'Http://' },
                  { label: 'Https://', value: 'Https://' },
                ]"
              />
              <yc-input default-value="mysite" />
              <yc-select
                default-value=".com"
                style="width: 80px"
                :options="[
                  { label: '.com', value: '.com' },
                  { label: '.jp', value: '.jp' },
                  { label: '.cn', value: '.cn' },
                  { label: '.org', value: '.org' },
                ]"
              />
            </yc-space-compact>
          </div>
          <br>
          <yc-row>
            <yc-col :span="12">
              <yc-divider title-placement="start">
                Select example
              </yc-divider>
              <yc-space wrap>
                <yc-select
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
                <yc-select
                  disabled
                  default-value="مورچه"
                  style="width: 120px"
                  :options="[{ label: 'مورچه', value: 'مورچه' }]"
                />
                <yc-select
                  loading
                  default-value="مورچه"
                  style="width: 120px"
                  :options="[{ label: 'مورچه', value: 'مورچه' }]"
                />
                <yc-select
                  show-search
                  style="width: 200px"
                  placeholder="Select a person"
                  :options="[
                    { label: 'jack', value: 'jack' },
                    { label: 'سعید', value: 'سعید' },
                    { label: 'Tom', value: 'tom' },
                  ]"
                />
              </yc-space>
            </yc-col>
            <yc-col :span="12">
              <yc-divider title-placement="start">
                TreeSelect example
              </yc-divider>
              <yc-tree-select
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
              </yc-tree-select>
            </yc-col>
          </yc-row>
          <br>
          <yc-row>
            <yc-col :span="24">
              <yc-divider title-placement="start">
                Modal example
              </yc-divider>
              <yc-button type="primary" @click="showModal">
                Open Modal
              </yc-button>
              <yc-modal
                v-model:open="modalOpen"
                title="پنچره ساده"
                @ok="handleModalOk"
                @cancel="handleModalCancel"
              >
                <p>نگاشته‌های خود را اینجا قراردهید</p>
                <p>نگاشته‌های خود را اینجا قراردهید</p>
                <p>نگاشته‌های خود را اینجا قراردهید</p>
              </yc-modal>
            </yc-col>
          </yc-row>
          <br>
          <yc-row>
            <yc-col :span="24">
              <yc-divider title-placement="start">
                Timeline example
              </yc-divider>
              <yc-timeline
                orientation="horizontal"
                :items="[
                  { title: 'Finished', content: 'This is a description.', status: 'finish' },
                  { title: 'In Progress', content: 'This is a description.', loading: true },
                  { title: 'Waiting', content: 'This is a description.', status: 'process' },
                ]"
              />
            </yc-col>
          </yc-row>
          <br>
          <yc-row>
            <yc-col :span="12">
              <yc-divider title-placement="start">
                Rate example
              </yc-divider>
              <yc-rate v-model:value="rateValue" allow-half />
              <br>
              <strong>* Note:</strong> Half star not implemented in RTL direction, it will be
              supported after
              <a href="" target="_blank" rel="noreferrer">rc-rate</a>
              implement rtl support.
            </yc-col>
            <yc-col :span="12">
              <yc-divider title-placement="start">
                Badge example
              </yc-divider>
              <yc-badge :count="badgeCount">
                <a href="#" class="head-example" />
              </yc-badge>
              <yc-space-compact>
                <yc-button @click="declineBadge">
                  <template #icon>
                    <MinusOutlined />
                  </template>
                </yc-button>
                <yc-button @click="increaseBadge">
                  <template #icon>
                    <PlusOutlined />
                  </template>
                </yc-button>
              </yc-space-compact>
              <div style="margin-top: 12px;">
                <yc-badge :dot="showBadge">
                  <a href="#" class="head-example" />
                </yc-badge>
                <yc-switch v-model:checked="showBadge" />
              </div>
            </yc-col>
          </yc-row>
        </yc-col>
      </yc-row>
      <br>
      <br>
      <yc-row>
        <yc-col :span="24">
          <yc-divider title-placement="start">
            Pagination example
          </yc-divider>
          <yc-pagination :default-current="3" :total="500" show-size-changer />
        </yc-col>
      </yc-row>
      <br>
      <yc-row>
        <yc-col :span="24">
          <yc-divider title-placement="start">
            Grid System example
          </yc-divider>
          <div class="grid-demo">
            <div class="code-box-demo">
              <p>
                <strong>* Note:</strong> Every calculation in RTL grid system is from right side
                (offset, push, etc.)
              </p>
              <yc-row>
                <yc-col :span="8">
                  col-8
                </yc-col>
                <yc-col :span="8" :offset="8">
                  col-8
                </yc-col>
              </yc-row>
              <yc-row>
                <yc-col :span="6" :offset="6">
                  col-6 col-offset-6
                </yc-col>
                <yc-col :span="6" :offset="6">
                  col-6 col-offset-6
                </yc-col>
              </yc-row>
              <yc-row>
                <yc-col :span="12" :offset="6">
                  col-12 col-offset-6
                </yc-col>
              </yc-row>
              <yc-row>
                <yc-col :span="18" :push="6">
                  col-18 col-push-6
                </yc-col>
                <yc-col :span="6" :pull="18">
                  col-6 col-pull-18
                </yc-col>
              </yc-row>
            </div>
          </div>
        </yc-col>
      </yc-row>
    </div>
  </yc-config-provider>
</template>

<style scoped>
:deep(.button-demo .yc-btn),
:deep(.button-demo .yc-btn-group) {
  margin-inline-end: 8px;
  margin-bottom: 12px;
}

:deep(.button-demo .yc-btn-group > .yc-btn),
:deep(.button-demo .yc-btn-group > span > .yc-btn) {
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

:deep(.yc-badge:not(.yc-badge-not-a-wrapper)) {
  margin-inline-end: 20px;
}

:deep(.yc-badge-rtl:not(.yc-badge-not-a-wrapper)) {
  margin-inline-end: 0;
  margin-inline-start: 20px;
}
</style>
