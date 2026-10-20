import { INTERNAL_COL_DEFINE } from './utils/legacyUtil'

export const COLUMN_RESIZE_META = Symbol('columnResizeMeta')

export const DEFAULT_COLUMN_MIN_WIDTH = 40
export const COLUMN_RESIZE_STEP = 10
export const COLUMN_RESIZE_STEP_LARGE = 50

export interface ColumnResizeMeta {
  id: string
  resizable: boolean
  source: any
}

export interface ColumnResizeSnapshot {
  id: string
  width: number
}

export interface InternalColumnWidths {
  selection?: number
  expand?: number
}

export interface ColumnResizeController {
  label?: string
  getWidth?: (id: string) => number
  onStart: (snapshot: ColumnResizeSnapshot[], internal?: InternalColumnWidths) => void
  onResize: (id: string, width: number) => number
  onResizeEnd: (id: string, width: number) => void
}

export function isSelectionColumn(column: any) {
  return typeof column?.className === 'string' && column.className.includes('selection-column')
}

export function isExpandColumn(column: any) {
  return column?.[INTERNAL_COL_DEFINE]?.columnType === 'EXPAND_COLUMN'
    || (typeof column?.className === 'string' && column.className.includes('row-expand-icon-cell'))
}

export function isScrollbarColumn(column: any) {
  return !!column?.scrollbar
}

export function readNumericWidth(width: unknown) {
  if (typeof width === 'number' && !Number.isNaN(width)) {
    return width
  }
  if (typeof width === 'string' && width.trim().endsWith('px')) {
    const value = Number.parseFloat(width)
    return Number.isNaN(value) ? 0 : value
  }
  return 0
}

export function clampColumnWidth(
  width: number,
  column?: { minWidth?: number, maxWidth?: number } | null,
) {
  const min = typeof column?.minWidth === 'number' ? column.minWidth : DEFAULT_COLUMN_MIN_WIDTH
  const max = typeof column?.maxWidth === 'number' ? column.maxWidth : Number.POSITIVE_INFINITY
  return Math.min(max, Math.max(min, Math.round(width)))
}

export function readColumnResizeMeta(column: any): ColumnResizeMeta | undefined {
  return column?.[COLUMN_RESIZE_META]
}

/** Keep key, dataIndex and fallback positions in separate namespaces. */
export function getColumnResizeId(column: any, path: string): string {
  if (column.key !== undefined && column.key !== null) {
    return `key:${JSON.stringify([typeof column.key, String(column.key)])}`
  }
  if (column.dataIndex !== undefined && column.dataIndex !== null) {
    return `data:${JSON.stringify(column.dataIndex)}`
  }
  return `path:${path}`
}

/** All columns, including merged/disabled headers, have a colgroup measurement node. */
export function measureColumnResizeState(root: HTMLElement | null | undefined) {
  const snapshot: ColumnResizeSnapshot[] = []
  const internal: InternalColumnWidths = {}
  if (!root) return { snapshot, internal }
  const seen = new Set<string>()
  root.querySelectorAll<HTMLElement>('[data-column-resize-id], [data-column-resize-internal]').forEach((node) => {
    const id = node.dataset.columnResizeId
    const kind = node.dataset.columnResizeInternal as keyof InternalColumnWidths | undefined
    const width = node.getBoundingClientRect().width || node.offsetWidth
    if (width <= 0) return
    if (id && !seen.has(id)) {
      seen.add(id)
      snapshot.push({ id, width })
    }
    if (kind && internal[kind] == null) internal[kind] = width
  })
  return { snapshot, internal }
}

export function readConfiguredWidth(width: unknown, root?: HTMLElement | null) {
  const numeric = readNumericWidth(width)
  if (numeric > 0) return numeric
  if (typeof width === 'string' && width.trim().endsWith('%')) {
    const table = root?.querySelector('table')
    const total = table?.getBoundingClientRect().width || table?.offsetWidth || root?.clientWidth || 0
    return total * Number.parseFloat(width) / 100 || 0
  }
  return 0
}
