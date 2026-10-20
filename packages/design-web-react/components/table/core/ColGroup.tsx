import { isExpandColumn, isSelectionColumn, isScrollbarColumn, readColumnResizeMeta } from './columnResize';
import * as React from 'react';
import type { ColumnType } from './interface';
import { INTERNAL_COL_DEFINE } from './utils/legacyUtil';
import { useContext } from './context/useContext';
import TableContext from './context/TableContext';

export interface ColGroupProps<RecordType> {
  colWidths: readonly (number | string | undefined)[];
  columns?: readonly ColumnType<RecordType>[];
  columCount?: number;
}

const ColGroup = <RecordType,>(props: ColGroupProps<RecordType>) => {
  const { colWidths, columns, columCount } = props;

  const { tableLayout, resizableColumns } = useContext(TableContext, ['tableLayout', 'resizableColumns']);

  const cols: React.ReactElement<any>[] = [];
  const len = columCount || columns?.length || 0;

  // Only insert col with width & additional props
  // Skip if rest col do not have any useful info
  let mustInsert = false;
  for (let i = len - 1; i >= 0; i -= 1) {
    const width = colWidths[i];
    const column = columns && columns[i];
    let additionalProps: Record<string, unknown> | undefined;
    let minWidth: number | undefined;
    if (column) {
      additionalProps = (column as ColumnType<RecordType> & { [INTERNAL_COL_DEFINE]?: Record<string, unknown> })[INTERNAL_COL_DEFINE];

      // fixed will cause layout problems
      if (tableLayout === 'auto') {
        minWidth = column.minWidth;
      }
    }

    if ((resizableColumns && !isScrollbarColumn(column)) || width || minWidth || additionalProps || mustInsert) {
      const { columnType, ...restAdditionalProps } = additionalProps || {};
      cols.unshift(<col key={i} style={{ width, minWidth }} {...restAdditionalProps}
        data-column-resize-id={resizableColumns ? readColumnResizeMeta(column)?.id : undefined}
        data-column-resize-internal={resizableColumns
          ? isSelectionColumn(column) ? 'selection' : isExpandColumn(column) ? 'expand' : undefined
          : undefined}
      />);
      mustInsert = true;
    }
  }

  return cols.length > 0 ? <colgroup>{cols}</colgroup> : null;
};

export default ColGroup;
