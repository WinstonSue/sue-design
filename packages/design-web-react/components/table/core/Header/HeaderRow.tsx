import { isExpandColumn, isSelectionColumn, isScrollbarColumn, readColumnResizeMeta } from '../columnResize';
import ColumnResizeHandle from './ColumnResizeHandle';
import * as React from 'react';
import Cell from '../Cell';
import TableContext from '../context/TableContext';
import { useContext } from '../context/useContext';
import type {
  CellType,
  ColumnType,
  CustomizeComponent,
  GetComponentProps,
  StickyOffsets,
} from '../interface';
import { getCellFixedInfo } from '../utils/fixUtil';
import { getColumnsKey } from '../utils/valueUtil';
import type { TableProps } from '..';

export interface RowProps<RecordType> {
  cells: readonly CellType<RecordType>[];
  stickyOffsets: StickyOffsets;
  flattenColumns: readonly ColumnType<RecordType>[];
  rowComponent: CustomizeComponent;
  cellComponent: CustomizeComponent;
  onHeaderRow?: GetComponentProps<readonly ColumnType<RecordType>[]>;
  index: number;
  classNames: NonNullable<NonNullable<TableProps['classNames']>['header']>;
  styles: NonNullable<NonNullable<TableProps['styles']>['header']>;
}

const HeaderRow = <RecordType extends any>(props: RowProps<RecordType>) => {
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
  } = props;
  const { prefixCls, columnResize } = useContext(TableContext, ['prefixCls', 'columnResize']);
  let rowProps: React.HTMLAttributes<HTMLElement> = {};
  if (onHeaderRow) {
    rowProps = onHeaderRow(
      cells.map(cell => cell.column!),
      index,
    );
  }

  const columnsKey = getColumnsKey(cells.map(cell => cell.column!));

  return (
    <RowComponent {...rowProps} className={classNames.row} style={styles.row}>
      {cells.map((cell: CellType<RecordType>, cellIndex) => {
        const { colStart = cellIndex, colEnd = cellIndex, colSpan = 1 } = cell;
        const column = cell.column! as ColumnType<RecordType>;
        const fixedInfo = getCellFixedInfo(colStart, colEnd, flattenColumns, stickyOffsets);

        const additionalProps: React.ThHTMLAttributes<HTMLElement> = column?.onHeaderCell?.(column) || {};

        const meta = readColumnResizeMeta(column);
        const span = additionalProps.colSpan ?? colSpan ?? 1;
        const leaf = !cell.hasSubColumns && span === 1 && !isScrollbarColumn(column);
        const resizeId = leaf && !isExpandColumn(column) && !isSelectionColumn(column) ? meta?.id : undefined;
        const title = typeof meta?.source?.title === 'string' || typeof meta?.source?.title === 'number'
          ? String(meta.source.title) : undefined;
        return (
          <Cell
            {...cell}
            scope={column.title ? (colSpan > 1 ? 'colgroup' : 'col') : undefined}
            ellipsis={column.ellipsis}
            align={column.align}
            component={CellComponent}
            prefixCls={prefixCls}
            key={columnsKey[cellIndex]}
            {...fixedInfo}
            additionalProps={{ ...additionalProps,
              ...(columnResize ? {
                'data-column-resize-id': resizeId,
                'data-column-resize-internal': leaf
                  ? isSelectionColumn(column) ? 'selection' : isExpandColumn(column) ? 'expand' : undefined
                  : undefined,
              } : {}),
            }}
            appendNode={columnResize && resizeId && meta?.resizable !== false
              ? <ColumnResizeHandle columnId={resizeId} width={column.width} minWidth={column.minWidth} maxWidth={column.maxWidth} title={title} />
              : undefined}
            rowType="header"
          />
        );
      })}
    </RowComponent>
  );
};

if (process.env.NODE_ENV !== 'production') {
  HeaderRow.displayName = 'HeaderRow';
}

export default HeaderRow;
