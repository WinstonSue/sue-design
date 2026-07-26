<docs lang="zh-CN">
修改默认组件尺寸。
</docs>

<docs lang="en-US">
Config component size globally.
</docs>

<script setup lang="ts">
import type { ConfigProviderProps, TableProps } from '@sue/design-web-vue'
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
  <yc-radio-group v-model:value="componentSize">
    <yc-radio-button value="small">
      Small
    </yc-radio-button>
    <yc-radio-button value="medium">
      Medium
    </yc-radio-button>
    <yc-radio-button value="large">
      Large
    </yc-radio-button>
  </yc-radio-group>
  <yc-divider />
  <yc-config-provider :component-size="componentSize">
    <yc-space vertical :size="[0, 16]" style="width: 100%">
      <yc-input />
      <yc-tabs default-active-key="1" :items="tabItems" />
      <yc-input-search allow-clear />
      <yc-textarea allow-clear />
      <yc-select default-value="demo" :options="[{ value: 'demo' }]" />
      <yc-date-picker />
      <yc-range-picker />
      <yc-button>Button</yc-button>
      <yc-card title="Card">
        <yc-table :columns="columns" :data-source="dataSource" />
      </yc-card>
    </yc-space>
  </yc-config-provider>
</template>
