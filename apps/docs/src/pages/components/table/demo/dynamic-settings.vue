<docs lang="zh-CN">
选择不同配置组合查看效果。
</docs>

<docs lang="en-US">
Select different settings to see the result.

<style>
.table-demo-control-bar .yc-form-item {
  margin-inline-end: 16px !important;
  margin-bottom: 8px !important;
}
</style>
</docs>

<script setup lang="ts">
import type { TableProps } from '@sue/design-web-vue'
import { DownOutlined } from '@sue/design-web-vue'
import { computed, ref } from 'vue'

interface DataType {
  key: number
  name: string
  age: number
  address: string
  description: string
}

type SizeType = TableProps['size']
type TablePagination = NonNullable<Exclude<TableProps['pagination'], boolean>>
type TablePaginationPlacement = NonNullable<TablePagination['placement']>[number]
type ExpandableConfig = TableProps['expandable']
type TableRowSelection = TableProps['rowSelection']

const columns: TableProps['columns'] = [
  {
    title: 'Name',
    dataIndex: 'name',
  },
  {
    title: 'Age',
    dataIndex: 'age',
    sorter: (a, b) => a.age - b.age,
  },
  {
    title: 'Address',
    dataIndex: 'address',
    filters: [
      { text: 'London', value: 'London' },
      { text: 'New York', value: 'New York' },
    ],
    onFilter: (value, record) => record.address.indexOf(value as string) === 0,
  },
  {
    title: 'Action',
    key: 'action',
    sorter: true,
  },
]

const dataSource = Array.from({ length: 10 }).map<DataType>((_, i) => ({
  key: i,
  name: 'John Brown',
  age: Number(`${i}2`),
  address: `New York No. ${i} Lake Park`,
  description: `My name is John Brown, I am ${i}2 years old, living in New York No. ${i} Lake Park.`,
}))

const defaultExpandable: ExpandableConfig = {
  expandedRowRender: record => record.description,
}

const bordered = ref(false)
const loading = ref(false)
const size = ref<SizeType>('large')
const expandableEnabled = ref(true)
const showTitle = ref(false)
const showHeader = ref(true)
const showFooter = ref(true)
const rowSelectionEnabled = ref(true)
const hasData = ref(true)
const tableLayout = ref<'unset' | 'fixed'>('unset')
const top = ref<TablePaginationPlacement>('none')
const bottom = ref<TablePaginationPlacement>('bottomEnd')
const ellipsis = ref(false)
const yScroll = ref(false)
const xScroll = ref<'unset' | 'scroll' | 'fixed'>('unset')

const scroll = computed(() => {
  const next: { x?: number | string, y?: number | string } = {}
  if (yScroll.value) {
    next.y = 240
  }
  if (xScroll.value !== 'unset') {
    next.x = '120vw'
  }
  return next
})

const tableColumns = computed<TableProps['columns']>(() => {
  const next = columns.map(column => ({
    ...column,
    ellipsis: ellipsis.value,
  }))

  if (xScroll.value === 'fixed') {
    if (next[0]) {
      next[0].fixed = true
    }
    if (next.length > 0) {
      next[next.length - 1]!.fixed = 'right'
    }
  }

  return next as TableProps['columns']
})

const expandable = computed<ExpandableConfig | undefined>(() => (
  expandableEnabled.value ? defaultExpandable : undefined
))
const rowSelection = computed<TableRowSelection | undefined>(() => (
  rowSelectionEnabled.value ? {} : undefined
))
const tableData = computed(() => (hasData.value ? dataSource : []))
const pagination = computed<TableProps['pagination']>(() => ({
  placement: [top.value, bottom.value],
}))

function handleAction() {}
</script>

<template>
  <yc-form layout="inline" class="table-demo-control-bar" style="margin-bottom: 16px">
    <yc-form-item label="Bordered">
      <yc-switch v-model:checked="bordered" />
    </yc-form-item>
    <yc-form-item label="loading">
      <yc-switch v-model:checked="loading" />
    </yc-form-item>
    <yc-form-item label="Title">
      <yc-switch v-model:checked="showTitle" />
    </yc-form-item>
    <yc-form-item label="Column Header">
      <yc-switch v-model:checked="showHeader" />
    </yc-form-item>
    <yc-form-item label="Footer">
      <yc-switch v-model:checked="showFooter" />
    </yc-form-item>
    <yc-form-item label="Expandable">
      <yc-switch v-model:checked="expandableEnabled" />
    </yc-form-item>
    <yc-form-item label="Checkbox">
      <yc-switch v-model:checked="rowSelectionEnabled" />
    </yc-form-item>
    <yc-form-item label="Fixed Header">
      <yc-switch v-model:checked="yScroll" />
    </yc-form-item>
    <yc-form-item label="Has Data">
      <yc-switch v-model:checked="hasData" />
    </yc-form-item>
    <yc-form-item label="Ellipsis">
      <yc-switch v-model:checked="ellipsis" />
    </yc-form-item>
    <yc-form-item label="Size">
      <yc-radio-group v-model:value="size">
        <yc-radio-button value="large">
          Large
        </yc-radio-button>
        <yc-radio-button value="medium">
          Middle
        </yc-radio-button>
        <yc-radio-button value="small">
          Small
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Table Scroll">
      <yc-radio-group v-model:value="xScroll">
        <yc-radio-button value="unset">
          Unset
        </yc-radio-button>
        <yc-radio-button value="scroll">
          Scroll
        </yc-radio-button>
        <yc-radio-button value="fixed">
          Fixed Columns
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Table Layout">
      <yc-radio-group v-model:value="tableLayout">
        <yc-radio-button value="unset">
          Unset
        </yc-radio-button>
        <yc-radio-button value="fixed">
          Fixed
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Pagination Top">
      <yc-radio-group v-model:value="top">
        <yc-radio-button value="topStart">
          TopStart
        </yc-radio-button>
        <yc-radio-button value="topCenter">
          TopCenter
        </yc-radio-button>
        <yc-radio-button value="topEnd">
          TopEnd
        </yc-radio-button>
        <yc-radio-button value="none">
          None
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
    <yc-form-item label="Pagination Bottom">
      <yc-radio-group v-model:value="bottom">
        <yc-radio-button value="bottomStart">
          BottomStart
        </yc-radio-button>
        <yc-radio-button value="bottomCenter">
          BottomCenter
        </yc-radio-button>
        <yc-radio-button value="bottomEnd">
          BottomEnd
        </yc-radio-button>
        <yc-radio-button value="none">
          None
        </yc-radio-button>
      </yc-radio-group>
    </yc-form-item>
  </yc-form>
  <yc-table
    :bordered="bordered"
    :loading="loading"
    :size="size"
    :row-selection="rowSelection"
    :expandable="expandable"
    :scroll="scroll"
    :table-layout="tableLayout === 'unset' ? undefined : tableLayout"
    :show-header="showHeader"
    :columns="tableColumns"
    :data-source="tableData"
    :pagination="pagination"
  >
    <template v-if="showTitle" #title>
      Here is title
    </template>
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'action'">
        <yc-space size="medium">
          <a @click.prevent="handleAction">Delete</a>
          <a @click.prevent="handleAction">
            <yc-space>
              More actions
              <DownOutlined />
            </yc-space>
          </a>
        </yc-space>
      </template>
    </template>
    <template v-if="showFooter" #footer>
      Here is footer
    </template>
  </yc-table>
</template>
