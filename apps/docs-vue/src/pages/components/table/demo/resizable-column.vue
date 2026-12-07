<docs lang="zh-CN">
开启 `resizableColumns` 后，拖拽表头边缘即可调整列宽。只会改变当前列，其他列保持原宽度。`resizable: false` 可禁用单列，`minWidth` 和 `maxWidth` 限制调整范围。组件会记住当前会话的宽度，并通过 `resizeColumnEnd` 把像素宽度和业务列交出来；刷新后把偏好写回 `columns[].width`。动态列请设置唯一 `key`。
</docs>

<docs lang="en-US">
Turn on `resizableColumns` to drag a header edge and resize that column. Other columns keep their widths. Set `resizable: false` to disable one column, and use `minWidth` / `maxWidth` as the bounds. The table keeps the result for the current session and emits `resizeColumnEnd` with the pixel width and column. Write the preference back to `columns[].width` after reload. Give dynamic columns a stable `key`.
</docs>

<script setup lang="ts">
import type { TableProps } from '@w-sue/design-web-vue'
import { ref } from 'vue'

interface DataType {
  key: number
  date: string
  amount: number
  type: string
  note: string
}

const columns: TableProps<DataType>['columns'] = [
  {
    key: 'date',
    title: 'Date',
    dataIndex: 'date',
    width: 200,
    minWidth: 120,
    maxWidth: 320,
  },
  {
    key: 'amount',
    title: 'Amount',
    dataIndex: 'amount',
    width: 120,
    sorter: (a, b) => a.amount - b.amount,
  },
  {
    key: 'type',
    title: 'Type',
    dataIndex: 'type',
    width: 120,
    resizable: false,
  },
  {
    key: 'note',
    title: 'Note',
    dataIndex: 'note',
    width: '25%',
  },
  {
    title: 'Action',
    key: 'action',
  },
]

const dataSource: DataType[] = [
  { key: 0, date: '2018-02-11', amount: 120, type: 'income', note: 'transfer' },
  { key: 1, date: '2018-03-11', amount: 243, type: 'income', note: 'transfer' },
  { key: 2, date: '2018-04-11', amount: 98, type: 'income', note: 'transfer' },
]

const currentWidth = ref('')
const savedWidth = ref('')

function saveColumnWidth(width: number, column: { title?: unknown, dataIndex?: unknown, key?: unknown }) {
  const name = String(column.dataIndex || column.key || column.title || '')
  savedWidth.value = `${name}: ${width}px`
}
</script>

<template>
  <sue-table
    bordered
    resizable-columns
    :columns="columns"
    :data-source="dataSource"
    @resize-column="(width, column) => currentWidth = `${String(column.key)}: ${width}px`"
    @resize-column-end="saveColumnWidth"
  >
    <template #bodyCell="{ column }">
      <template v-if="column.key === 'action'">
        <a>Delete</a>
      </template>
    </template>
  </sue-table>
  <p aria-live="polite" style="margin-top: 12px">
    Current {{ currentWidth }} · Saved {{ savedWidth }}
  </p>
</template>
