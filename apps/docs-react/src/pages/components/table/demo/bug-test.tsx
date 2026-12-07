import React from 'react';
import { Table } from '@w-sue/design-web-react';
import type { TableProps } from '@w-sue/design-web-react';

interface DataType {
  key: string;
  name: string;
  age: number;
  address?: string | null;
}

/**
 * Vue uses ConfigProvider `transformCellText`. React has no equivalent;
 * empty cells are normalized via column `render`.
 */
const columns: TableProps<DataType>['columns'] = [
  { title: 'Name', dataIndex: 'name', key: 'name' },
  { title: 'Age', dataIndex: 'age', key: 'age' },
  {
    title: 'Address',
    dataIndex: 'address',
    key: 'address',
    render: (text) => (text === null || text === undefined || text === '' ? '-' : text),
  },
];

const dataSource: DataType[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: null,
  },
  { key: '2', name: 'Jim Green', age: 42, address: undefined },
  { key: '3', name: 'Joe Black', age: 32, address: '' },
];

const App: React.FC = () => <Table columns={columns} dataSource={dataSource} bordered />;

export default App;
