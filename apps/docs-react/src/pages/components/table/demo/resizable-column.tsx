import React, { useMemo, useRef, useState } from 'react';
import { Table } from '@sue/design-web-react';
import type { TableColumnsType, TableProps } from '@sue/design-web-react';
import { createStyles } from 'antd-style';

interface DataType {
  key: number;
  date: string;
  amount: number;
  type: string;
  note: string;
}

interface ResizeInfo {
  size: {
    width: number;
  };
}

interface ResizableTitleProps extends React.HTMLAttributes<HTMLTableCellElement> {
  width?: number;
  onResize?: (event: MouseEvent, info: ResizeInfo) => void;
}

const useStyles = createStyles(() => ({
  title: {
    position: 'relative',
  },
  handle: {
    position: 'absolute',
    top: 0,
    right: -4,
    width: 8,
    height: '100%',
    cursor: 'col-resize',
    userSelect: 'none',
  },
}));

const ResizableTitle: React.FC<ResizableTitleProps> = (props) => {
  const { onResize, width, children, className, style, ...restProps } = props;
  const { styles } = useStyles();
  const draggingRef = useRef(false);
  const stopNextClickRef = useRef(false);
  const startXRef = useRef(0);
  const startWidthRef = useRef(0);

  if (!width) {
    return (
      <th {...restProps} className={className} style={style}>
        {children}
      </th>
    );
  }

  const onMouseMove = (event: MouseEvent) => {
    if (!draggingRef.current) {
      return;
    }
    stopNextClickRef.current = true;
    const nextWidth = Math.max(startWidthRef.current + event.clientX - startXRef.current, 40);
    onResize?.(event, { size: { width: nextWidth } });
  };

  const onMouseUp = () => {
    draggingRef.current = false;
    document.removeEventListener('mousemove', onMouseMove);
    document.removeEventListener('mouseup', onMouseUp);
    setTimeout(() => {
      stopNextClickRef.current = false;
    }, 0);
  };

  const onMouseDown = (event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();
    draggingRef.current = true;
    stopNextClickRef.current = false;
    startXRef.current = event.clientX;
    startWidthRef.current =
      width || (event.currentTarget as HTMLElement).parentElement?.offsetWidth || 0;
    document.addEventListener('mousemove', onMouseMove);
    document.addEventListener('mouseup', onMouseUp);
  };

  const onClickCapture = (event: React.MouseEvent) => {
    if (stopNextClickRef.current) {
      event.stopPropagation();
      event.preventDefault();
      stopNextClickRef.current = false;
    }
  };

  return (
    <th
      {...restProps}
      className={[styles.title, className].filter(Boolean).join(' ')}
      style={{ ...style, width }}
      onClickCapture={onClickCapture}
    >
      {children}
      <span className={styles.handle} onMouseDown={onMouseDown} />
    </th>
  );
};

const dataSource: DataType[] = [
  {
    key: 0,
    date: '2018-02-11',
    amount: 120,
    type: 'income',
    note: 'transfer',
  },
  {
    key: 1,
    date: '2018-03-11',
    amount: 243,
    type: 'income',
    note: 'transfer',
  },
  {
    key: 2,
    date: '2018-04-11',
    amount: 98,
    type: 'income',
    note: 'transfer',
  },
];

const App: React.FC = () => {
  const [columns, setColumns] = useState<TableColumnsType<DataType>>([
    {
      title: 'Date',
      dataIndex: 'date',
      width: 200,
    },
    {
      title: 'Amount',
      dataIndex: 'amount',
      width: 100,
      sorter: (a, b) => a.amount - b.amount,
    },
    {
      title: 'Type',
      dataIndex: 'type',
      width: 100,
    },
    {
      title: 'Note',
      dataIndex: 'note',
      width: 100,
    },
    {
      title: 'Action',
      key: 'action',
      render: () => <a>Delete</a>,
    },
  ]);

  const handleResize =
    (index: number) =>
    (_event: MouseEvent, { size }: ResizeInfo) => {
      setColumns((prev) =>
        prev.map((col, colIndex) => (colIndex === index ? { ...col, width: size.width } : col)),
      );
    };

  const mergedColumns = useMemo<TableProps<DataType>['columns']>(
    () =>
      columns.map((col, index) => ({
        ...col,
        onHeaderCell: (column) =>
          ({
            width: (column as { width?: number }).width,
            onResize: handleResize(index),
          }) as ResizableTitleProps,
      })),
    [columns],
  );

  const components = {
    header: {
      cell: ResizableTitle,
    },
  };

  return (
    <Table
      bordered
      components={components}
      columns={mergedColumns}
      dataSource={dataSource}
    />
  );
};

export default App;
