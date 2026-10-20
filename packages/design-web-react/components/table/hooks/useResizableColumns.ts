import * as React from 'react';
import { useLayoutEffect } from '@rc-component/util';
import type { ColumnsType, ColumnType } from '../interface';
import type { ColumnResizeSnapshot } from '../core/columnResize';
import { EXPAND_COLUMN } from '../core';
import {
  COLUMN_RESIZE_META, clampColumnWidth, getColumnResizeId,
  measureColumnResizeState, readConfiguredWidth, readNumericWidth,
} from '../core/columnResize';
import { SELECTION_COLUMN } from './useSelection';

type Entry<RecordType> = {
  id: string;
  source: ColumnType<RecordType>;
  column: ColumnType<RecordType>;
  signature: string;
};

export default function useResizableColumns<RecordType>(
  columns: ColumnsType<RecordType>,
  sources: ColumnsType<RecordType>,
  enabled: boolean,
  root: React.RefObject<HTMLDivElement>,
  onResize?: (width: number, column: ColumnType<RecordType>) => void,
  onResizeEnd?: (width: number, column: ColumnType<RecordType>) => void,
) {
  const [, update] = React.useReducer((revision: number) => revision + 1, 0);
  const state = React.useRef({
    widths: new Map<string, number>(),
    signatures: new Map<string, string>(),
    entries: new Map<string, Entry<RecordType>>(),
    locked: false,
  }).current;

  const resizedColumns = React.useMemo(() => {
    if (!enabled) {
      state.widths.clear();
      state.signatures.clear();
      state.entries.clear();
      state.locked = false;
      return columns;
    }
    const alive = new Set<string>();
    function visit(list: ColumnsType<RecordType>, raw: ColumnsType<RecordType>, path = ''): ColumnsType<RecordType> {
      return list.map((column, index) => {
        if (column === SELECTION_COLUMN || column === EXPAND_COLUMN) return column;
        const position = path ? `${path}-${index}` : String(index);
        const source = raw[index] || column;
        if ('children' in column && column.children?.length) {
          return { ...column, children: visit(column.children, 'children' in source ? source.children : column.children, position) };
        }
        const id = getColumnResizeId(column, position);
        const signature = column.width == null ? '' : `${typeof column.width}:${String(column.width)}`;
        const previous = state.signatures.get(id);
        if ((previous !== undefined && previous !== signature) || (state.locked && !state.widths.has(id))) {
          const width = readConfiguredWidth(column.width, root.current);
          if (width > 0) state.widths.set(id, width);
          else state.widths.delete(id);
        }
        alive.add(id);
        state.signatures.set(id, signature);
        state.entries.set(id, { id, source, column, signature });
        return {
          ...column,
          ...(state.locked && state.widths.has(id) ? { width: state.widths.get(id) } : {}),
          [COLUMN_RESIZE_META]: { id, source, resizable: column.resizable !== false },
        };
      });
    }
    const result = visit(columns, sources);
    for (const id of state.entries.keys()) {
      if (!alive.has(id)) {
        state.entries.delete(id);
        state.widths.delete(id);
        state.signatures.delete(id);
      }
    }
    return result;
    // Width updates are deliberately memoized by their value revision.
  }, [columns, sources, enabled, state, root, state.locked, [...state.widths.values()].join(',')]);

  useLayoutEffect(() => {
    if (!enabled || !state.locked) return;
    let changed = false;
    for (const { id, width } of measureColumnResizeState(root.current).snapshot) {
      if (!state.widths.has(id) && state.entries.has(id)) {
        state.widths.set(id, width);
        changed = true;
      }
    }
    if (changed) update();
  }, [resizedColumns, enabled, root, state]);

  return {
    columns: resizedColumns,
    locked: enabled && state.locked,
    onStart(snapshot: ColumnResizeSnapshot[]) {
      for (const { id, width } of snapshot) {
        if (state.entries.has(id) && (!state.locked || !state.widths.has(id))) {
          const entry = state.entries.get(id)!;
          const next = width || readNumericWidth(entry.column.width);
          if (next > 0) state.widths.set(id, next);
        }
      }
      state.locked = true;
      update();
    },
    onResize(id: string, width: number) {
      const entry = state.entries.get(id);
      if (!enabled || !entry) return width;
      const next = clampColumnWidth(width, entry.column);
      if (state.widths.get(id) !== next) {
        state.widths.set(id, next);
        update();
        onResize?.(next, entry.source);
      }
      return next;
    },
    onResizeEnd(id: string, width: number) {
      const entry = state.entries.get(id);
      if (enabled && entry) onResizeEnd?.(state.widths.get(id) ?? width, entry.source);
    },
  };
}
