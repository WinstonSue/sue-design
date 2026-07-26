<docs lang="zh-CN">
通过 ConfigProvider 统一设置空状态。
</docs>

<docs lang="en-US">
Use ConfigProvider to customize empty content.
</docs>

<script setup lang="ts">
import { SmileOutlined } from '@sue/design-web-vue'
import { h, ref } from 'vue'

const customize = ref(true)
const controlStyle = { width: '200px' }

function renderEmpty() {
  return h(
    'div',
    { style: { textAlign: 'center' } },
    [
      h(SmileOutlined, { style: { fontSize: '20px' } }),
      h('p', 'Data Not Found'),
    ],
  )
}

const columns = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
]

const renderTransferItem = (item: any) => item.title
</script>

<template>
  <yc-switch
    v-model:checked="customize"
    checked-children="customize"
    un-checked-children="default"
  />
  <yc-divider />
  <yc-config-provider :render-empty="customize ? renderEmpty : undefined">
    <yc-space vertical style="width: 100%">
      <h4>Select</h4>
      <yc-select :style="controlStyle" />
      <h4>TreeSelect</h4>
      <yc-tree-select :style="controlStyle" :tree-data="[]" />
      <h4>Cascader</h4>
      <yc-cascader :style="controlStyle" :options="[]" show-search />
      <h4>Transfer</h4>
      <yc-transfer :data-source="[]" :target-keys="[]" :render="renderTransferItem" />
      <h4>Table</h4>
      <yc-table style="margin-top: 8px" :columns="columns" :data-source="[]" />
    </yc-space>
    <!--    <template #renderEmpty> -->
    <!--      <div style="text-align: center"> -->
    <!--        <SmileOutlined style="font-size: 20px" /> -->
    <!--        <p>Data Not Found</p> -->
    <!--      </div> -->
    <!--    </template> -->
  </yc-config-provider>
</template>
