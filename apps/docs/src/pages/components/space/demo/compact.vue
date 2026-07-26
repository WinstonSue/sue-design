<docs lang="zh-CN">
紧凑布局组件，适合用于输入框、选择器等组件的组合。
</docs>

<docs lang="en-US">
Compact layout component, suitable for combining input boxes, selectors and other components.
</docs>

<script setup lang="ts">
import { CopyOutlined } from '@sue/design-web-vue'
import { ref } from 'vue'

const zhejiangJiangsuOptions = [
  { label: 'Zhejiang', value: 'Zhejiang' },
  { label: 'Jiangsu', value: 'Jiangsu' },
]

const option12Options = [
  { label: 'Option1', value: 'Option1' },
  { label: 'Option2', value: 'Option2' },
]

const option11Options = [
  { label: 'Option1-1', value: 'Option1-1' },
  { label: 'Option1-2', value: 'Option1-2' },
]

const option22Options = [
  { label: 'Option2-1', value: 'Option2-1' },
  { label: 'Option2-2', value: 'Option2-2' },
]

const betweenExceptOptions = [
  { label: 'Between', value: '1' },
  { label: 'Except', value: '2' },
]

const signOptions = [
  { label: 'Sign Up', value: 'Sign Up' },
  { label: 'Sign In', value: 'Sign In' },
]

const emailOptions = [{ value: 'text 1' }, { value: 'text 2' }]

const addressOptions = [
  {
    value: 'zhejiang',
    label: 'Zhejiang',
    children: [
      {
        value: 'hangzhou',
        label: 'Hangzhou',
        children: [
          {
            value: 'xihu',
            label: 'West Lake',
          },
        ],
      },
    ],
  },
  {
    value: 'jiangsu',
    label: 'Jiangsu',
    children: [
      {
        value: 'nanjing',
        label: 'Nanjing',
        children: [
          {
            value: 'zhonghuamen',
            label: 'Zhong Hua Men',
          },
        ],
      },
    ],
  },
]

const treeData = [
  {
    value: 'parent 1',
    title: 'parent 1',
    children: [
      {
        value: 'parent 1-0',
        title: 'parent 1-0',
        children: [
          { value: 'leaf1', title: 'leaf1' },
          { value: 'leaf2', title: 'leaf2' },
        ],
      },
      {
        value: 'parent 1-1',
        title: 'parent 1-1',
        children: [
          { value: 'leaf3', title: 'leaf3' },
        ],
      },
    ],
  },
]

const value = ref('leaf1')
</script>

<template>
  <yc-space orientation="vertical">
    <yc-space-compact block>
      <yc-input style="width: 20%" default-value="0571" />
      <yc-input style="width: 30%" default-value="26888888" />
    </yc-space-compact>
    <yc-space-compact block size="small">
      <yc-input style="width: calc(100% - 200px)" default-value="https://ant.design" />
      <yc-button type="primary">
        Submit
      </yc-button>
    </yc-space-compact>
    <yc-space-compact block>
      <yc-input style="width: calc(100% - 200px)" default-value="https://ant.design" />
      <yc-button type="primary">
        Submit
      </yc-button>
    </yc-space-compact>
    <yc-space-compact block>
      <yc-input
        style="width: calc(100% - 200px)"
        default-value="git@git.internal.example:design-web.git"
      />
      <yc-tooltip title="copy git url">
        <yc-button>
          <template #icon>
            <CopyOutlined />
          </template>
        </yc-button>
      </yc-tooltip>
    </yc-space-compact>
    <yc-space-compact block>
      <yc-select
        allow-clear
        default-value="Zhejiang"
        :options="zhejiangJiangsuOptions"
      />
      <yc-input style="width: 50%" default-value="Xihu District, Hangzhou" />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-select
        allow-clear
        mode="multiple"
        default-value="Zhejiang"
        style="width: 50%"
        :options="zhejiangJiangsuOptions"
      />
      <yc-input style="width: 50%" default-value="Xihu District, Hangzhou" />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-input-search style="width: 30%" default-value="0571" />
      <yc-input-search allow-clear style="width: 50%" default-value="26888888" />
      <yc-input-search style="width: 20%" default-value="+1" />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-select
        default-value="Option1"
        :options="option12Options"
      />
      <yc-input style="width: 50%" default-value="input content" />
      <yc-input-number :default-value="12" />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-input style="width: 50%" default-value="input content" />
      <yc-date-picker style="width: 50%" />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-range-picker style="width: 70%" />
      <yc-input style="width: 30%" default-value="input content" />
      <yc-button type="primary">
        查询
      </yc-button>
    </yc-space-compact>
    <yc-space-compact block>
      <yc-input style="width: 30%" default-value="input content" />
      <yc-range-picker style="width: 70%" />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-select
        default-value="Option1-1"
        :options="option11Options"
      />
      <yc-select
        default-value="Option2-2"
        :options="option22Options"
      />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-select
        default-value="1"
        :options="betweenExceptOptions"
      />
      <yc-input style="width: 100px; text-align: center" placeholder="Minimum" />
      <yc-input
        class="site-input-split"
        style="width: 30px; border-inline-start: 0; border-inline-end: 0; pointer-events: none"
        placeholder="~"
        disabled
      />
      <yc-input
        class="site-input-right"
        style="width: 100px; text-align: center"
        placeholder="Maximum"
      />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-select
        default-value="Sign Up"
        style="width: 30%"
        :options="signOptions"
      />
      <yc-auto-complete
        style="width: 70%"
        placeholder="Email"
        :options="emailOptions"
      />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-time-picker style="width: 70%" />
      <yc-cascader
        style="width: 70%"
        :options="addressOptions"
        placeholder="Select Address"
      />
    </yc-space-compact>
    <yc-space-compact block>
      <yc-time-range-picker />
      <yc-tree-select
        v-model:value="value"
        show-search
        style="width: 60%"
        :dropdown-style="{ maxHeight: '400px', overflow: 'auto' }"
        placeholder="Please select"
        allow-clear
        tree-default-expand-all
        :tree-data="treeData"
      >
        <template #title="{ value: val, title }">
          <b v-if="val === 'leaf3'" style="color: #08c">{{ title }}</b>
          <template v-else>
            {{ title }}
          </template>
        </template>
      </yc-tree-select>
      <yc-button type="primary">
        Submit
      </yc-button>
    </yc-space-compact>
    <yc-space-compact>
      <yc-input placeholder="input here" />
      <yc-space-addon>$</yc-space-addon>
      <yc-input-number placeholder="another input" style="width: 100%" />
      <yc-input-number placeholder="another input" style="width: 100%" />
      <yc-space-addon>$</yc-space-addon>
    </yc-space-compact>
    <yc-space-compact>
      <yc-input placeholder="input here" />
      <yc-color-picker />
    </yc-space-compact>
    <yc-space-compact>
      <yc-button type="primary">
        Button
      </yc-button>
      <yc-input placeholder="input here" />
      <yc-space-addon>$</yc-space-addon>
    </yc-space-compact>
  </yc-space>
</template>
