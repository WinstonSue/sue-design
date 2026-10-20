import type {
  CellType,
  ColumnType,
  CustomizeComponent,
  GetComponentProps,
  StickyOffsets,
} from '../interface'
import type { TableProps } from '../Table'
import { clsx } from '../../../_util/core'
import { defineComponent } from 'vue'
import Cell from '../Cell'
import {
  isExpandColumn,
  isScrollbarColumn,
  isSelectionColumn,
  readColumnResizeMeta,
} from '../columnResize'
import { useInjectTableContext } from '../context/TableContext'
import { getCellFixedInfo } from '../utils/fixUtil'
import { getColumnsKey } from '../utils/valueUtil'
import ColumnResizeHandle from './ColumnResizeHandle'

export interface RowProps<RecordType> {
  cells: readonly CellType<RecordType>[]
  stickyOffsets: StickyOffsets
  flattenColumns: readonly ColumnType<RecordType>[]
  rowComponent: CustomizeComponent
  cellComponent: CustomizeComponent
  onHeaderRow?: GetComponentProps<readonly ColumnType<RecordType>[]>
  index: number
  classNames: NonNullable<TableProps['classNames']>['header']
  styles: NonNullable<TableProps['styles']>['header']
}

const HeaderRow = defineComponent<RowProps<any>>({
  name: 'TableHeaderRow',
  props: [
    'cells',
    'stickyOffsets',
    'flattenColumns',
    'rowComponent',
    'cellComponent',
    'onHeaderRow',
    'index',
    'classNames',
    'styles',
  ] as any,
  setup(props) {
    const context = useInjectTableContext()
    return () => {
      const { prefixCls } = context
      const {
        cells,
        stickyOffsets,
        flattenColumns,
        rowComponent: RowComponent,
        cellComponent: CellComponent,
        onHeaderRow,
        index,
        classNames,
        styles,
      } = props

      let rowProps: Record<string, any> | undefined
      const rowColumns = cells.map(cell => cell.column).filter(Boolean) as ColumnType<any>[]
      if (onHeaderRow) {
        rowProps = onHeaderRow(rowColumns, index)
      }

      const columnsKey = getColumnsKey(rowColumns)

      const mergedRowClass = clsx(classNames?.row, rowProps?.className, rowProps?.class)
      const mergedRowStyle = {
        ...(styles?.row || {}),
        ...(rowProps?.style || {}),
      }

      return (
        <RowComponent {...rowProps} class={mergedRowClass} style={mergedRowStyle}>
          {cells.map((cell: any, cellIndex: number) => {
            const { column, colStart, colEnd, colSpan } = cell
            const fixedInfo = getCellFixedInfo(colStart, colEnd, flattenColumns, stickyOffsets)
            const additionalProps = column?.onHeaderCell?.(column) || {}
            const meta = readColumnResizeMeta(column)
            const span = additionalProps.colSpan ?? colSpan ?? 1
            const leaf = !cell.hasSubColumns && span === 1 && !isScrollbarColumn(column)
            const resizeId = leaf && meta?.id && !isSelectionColumn(column) && !isExpandColumn(column)
              ? meta.id
              : undefined
            const resizeInternal = leaf && isSelectionColumn(column)
              ? 'selection'
              : leaf && isExpandColumn(column)
                ? 'expand'
                : undefined
            const sourceTitle = meta?.source?.title
            const title = typeof sourceTitle === 'string' || typeof sourceTitle === 'number'
              ? String(sourceTitle)
              : undefined
            const showHandle = !!context.columnResize && !!resizeId && meta?.resizable !== false
            return (
              <Cell
                {...cell}
                colIndex={colStart ?? cellIndex}
                scope={column.title ? (span > 1 ? 'colgroup' : 'col') : null}
                ellipsis={column.ellipsis}
                align={column.align}
                component={CellComponent}
                prefixCls={prefixCls}
                key={columnsKey[cellIndex]}
                {...fixedInfo}
                additionalProps={additionalProps}
                rowType="header"
                columnResizeId={resizeId}
                columnResizeInternal={resizeInternal}
                appendNode={showHandle
                  ? (
                      <ColumnResizeHandle
                        columnId={resizeId}
                        width={column.width}
                        minWidth={column.minWidth}
                        maxWidth={column.maxWidth}
                        title={title}
                      />
                    )
                  : undefined}
              >
                { cell.children }
              </Cell>
            )
          })}
        </RowComponent>
      )
    }
  },
})

export default HeaderRow
