# Resizable Column

## Source

```tsx
import React, { useState } from 'react';
import { Table } from '@sue/design-web-react';
import type { TableColumnsType } from '@sue/design-web-react';

interface DataType { key: number; date: string; amount: number; type: string; note: string; }
const columns: TableColumnsType<DataType> = [
  { key: 'date', title: 'Date', dataIndex: 'date', width: 200, minWidth: 120, maxWidth: 320 },
  { key: 'amount', title: 'Amount', dataIndex: 'amount', width: 120, sorter: (a, b) => a.amount - b.amount },
  { key: 'type', title: 'Type', dataIndex: 'type', width: 120, resizable: false },
  { key: 'note', title: 'Note', dataIndex: 'note', width: '25%' },
  { key: 'action', title: 'Action', render: () => <a>Delete</a> },
];
const dataSource: DataType[] = [
  { key: 0, date: '2018-02-11', amount: 120, type: 'income', note: 'transfer' },
  { key: 1, date: '2018-03-11', amount: 243, type: 'income', note: 'transfer' },
  { key: 2, date: '2018-04-11', amount: 98, type: 'income', note: 'transfer' },
];

export default function App() {
  const [currentWidth, setCurrentWidth] = useState('');
  const [savedWidth, setSavedWidth] = useState('');
  return <>
    <Table bordered resizableColumns columns={columns} dataSource={dataSource}
      onResizeColumn={(width, column) => setCurrentWidth(`${String(column.key)}: ${width}px`)}
      onResizeColumnEnd={(width, column) => {
        // Persist this pair in your own preference store; restore it in columns[].width after reload.
        setSavedWidth(`${String(column.key)}: ${width}px`);
      }}
    />
    <p aria-live="polite">{currentWidth && `Current ${currentWidth}`}{savedWidth && ` · Saved ${savedWidth}`}</p>
  </>;
}
```
