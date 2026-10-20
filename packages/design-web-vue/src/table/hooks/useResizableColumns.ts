import type { ComputedRef } from 'vue'
import type { ColumnGroupType, ColumnsType, ColumnType } from '../interface'
import type { ColumnResizeSnapshot } from '../core/columnResize'
import { EXPAND_COLUMN } from '../core/constant'
import { COLUMN_RESIZE_META, clampColumnWidth, getColumnResizeId, measureColumnResizeState, readConfiguredWidth, readNumericWidth } from '../core/columnResize'
import { computed, nextTick, ref, toRaw, watch } from 'vue'
import { getColumnPos } from '../util'
import { SELECTION_COLUMN } from './useSelection'

interface ColumnEntry {
  id: string
  column: ColumnType<any>
  limits: ColumnType<any>
  sig: string
}

function isSentinel(column: any) {
  return column === SELECTION_COLUMN || column === EXPAND_COLUMN
}

function widthSignature(width: unknown) {
  if (width == null || width === '') {
    return ''
  }
  return `${typeof width}:${String(width)}`
}

function isGroupColumn(column: any): column is ColumnGroupType<any> {
  return Array.isArray(column?.children) && column.children.length > 0
}

function walkLeaves(
  columns: ColumnsType<any> | undefined,
  pos: string | undefined,
  visit: (column: ColumnType<any>, id: string) => void,
) {
  ;(columns || []).forEach((column, index) => {
    if (!column || isSentinel(column)) {
      return
    }
    const path = getColumnPos(index, pos)
    if (isGroupColumn(column)) {
      walkLeaves(column.children, path, visit)
      return
    }
    visit(column, getColumnResizeId(column, path))
  })
}

function collectEntries(
  columns: ColumnsType<any> | undefined,
  sourceColumns?: ColumnsType<any>,
) {
  const entries: ColumnEntry[] = []
  const sources = sourceColumns || columns
  walkLeaves(columns, undefined, (column, id) => {
    entries.push({ id, column, limits: column, sig: '' })
  })
  const sourceEntries: ColumnType<any>[] = []
  walkLeaves(sources, undefined, (column) => {
    sourceEntries.push(column)
  })
  return entries.map((entry, index) => {
    const source = sourceEntries[index] || entry.column
    return {
      id: entry.id,
      column: source,
      limits: entry.limits,
      sig: widthSignature(entry.limits.width),
    }
  })
}

export default function useResizableColumns(
  columnsSource: ComputedRef<ColumnsType<any>>,
  enabled: ComputedRef<boolean>,
  options: {
    sourceColumns?: ComputedRef<ColumnsType<any>>
    getRoot?: () => HTMLElement | null | undefined
    onResize?: (width: number, column: ColumnType<any>) => void
    onResizeEnd?: (width: number, column: ColumnType<any>) => void
  },
) {
  const revision = ref(0)
  const locked = ref(false)
  const widths = new Map<string, number>()
  const sourceSignatures = new Map<string, string>()
  const columnsById = new Map<string, ColumnType<any>>()
  let entries: ColumnEntry[] = []

  function bump() {
    revision.value += 1
  }

  async function measureMissing() {
    await nextTick()
    if (!locked.value) {
      return
    }
    const root = options.getRoot?.()
    if (!root) {
      return
    }
    let changed = false
    measureColumnResizeState(root).snapshot.forEach(({ id, width: measured }) => {
      if (!id || widths.has(id)) {
        return
      }
      if (measured > 0) {
        widths.set(id, measured)
        changed = true
      }
    })
    if (changed) {
      bump()
    }
  }

  watch(
    () => {
      if (!enabled.value) {
        return null
      }
      return collectEntries(columnsSource.value, options.sourceColumns?.value)
    },
    (nextEntries) => {
      if (!enabled.value || !nextEntries) {
        if (widths.size || sourceSignatures.size || locked.value) {
          widths.clear()
          sourceSignatures.clear()
          columnsById.clear()
          entries = []
          locked.value = false
          bump()
        }
        return
      }

      entries = nextEntries
      columnsById.clear()
      const alive = new Set<string>()
      let changed = false

      nextEntries.forEach(({ id, column, limits, sig }) => {
        alive.add(id)
        columnsById.set(id, toRaw(column))
        const previous = sourceSignatures.get(id)
        if (previous !== undefined && previous !== sig) {
          const numericWidth = readConfiguredWidth(limits.width, options.getRoot?.())
          if (numericWidth > 0) {
            widths.set(id, numericWidth)
          }
          else {
            widths.delete(id)
          }
          changed = true
        }
        else if (locked.value && !widths.has(id)) {
          const numericWidth = readConfiguredWidth(limits.width, options.getRoot?.())
          if (numericWidth > 0) {
            widths.set(id, numericWidth)
            changed = true
          }
        }
        sourceSignatures.set(id, sig)
      })

      ;[...widths.keys()].forEach((id) => {
        if (!alive.has(id)) {
          widths.delete(id)
          changed = true
        }
      })
      ;[...sourceSignatures.keys()].forEach((id) => {
        if (!alive.has(id)) {
          sourceSignatures.delete(id)
        }
      })

      if (changed) {
        bump()
      }
    },
    { immediate: true },
  )

  function mapColumns(columns: ColumnsType<any> | undefined, pos?: string): ColumnsType<any> {
    return (columns || []).map((column, index) => {
      if (!column || isSentinel(column)) {
        return column
      }
      const path = getColumnPos(index, pos)
      if (isGroupColumn(column)) {
        return {
          ...column,
          children: mapColumns(column.children, path),
        }
      }
      const id = getColumnResizeId(column, path)
      const next: any = {
        ...column,
        [COLUMN_RESIZE_META]: {
          id,
          resizable: column.resizable !== false,
          source: columnsById.get(id) || toRaw(column),
        },
      }
      if (locked.value && widths.has(id)) {
        next.width = widths.get(id)
      }
      return next
    })
  }

  const columns = computed(() => {
    void revision.value
    if (!enabled.value) {
      return columnsSource.value
    }
    return mapColumns(columnsSource.value)
  })

  watch(columns, () => {
    if (locked.value) void measureMissing()
  }, { flush: 'post' })

  function resolveWidth(id: string, width: number) {
    const domWidth = entries.find(entry => entry.id === id)
    const measured = width > 0 ? width : 0
    const configured = readNumericWidth(domWidth?.limits.width)
    return measured || configured
  }

  function onStart(snapshot: ColumnResizeSnapshot[]) {
    const measured = new Map(snapshot.map(item => [item.id, item.width]))
    let changed = false
    entries.forEach(({ id }) => {
      if (locked.value && widths.has(id)) {
        return
      }
      const width = resolveWidth(id, measured.get(id) || 0)
      if (width > 0) {
        widths.set(id, width)
        changed = true
      }
    })
    if (!locked.value) {
      locked.value = true
      changed = true
    }
    if (changed) {
      bump()
    }
  }

  function onResize(id: string, width: number) {
    const column = columnsById.get(id)
    const next = clampColumnWidth(width, entries.find(entry => entry.id === id)?.limits || column)
    const previous = widths.get(id)
    if (!locked.value) {
      locked.value = true
    }
    if (previous === next) {
      return next
    }
    widths.set(id, next)
    bump()
    if (column) {
      options.onResize?.(next, column)
    }
    return next
  }

  function onResizeEnd(id: string, width: number) {
    const column = columnsById.get(id)
    const next = widths.get(id) ?? clampColumnWidth(width, column)
    if (column) {
      options.onResizeEnd?.(next, column)
    }
  }

  return {
    columns,
    locked,
    onStart,
    onResize,
    onResizeEnd,
  }
}
