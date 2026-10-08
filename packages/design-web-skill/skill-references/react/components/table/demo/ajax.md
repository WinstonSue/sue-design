# Ajax

## Source

```tsx
import React, { useEffect, useState } from 'react';
import type { GetProp, TableProps } from '@sue/design-web-react';
import { Table } from '@sue/design-web-react';
import type { SorterResult } from '@sue/design-web-react/table/interface';

type ColumnsType<T extends object = object> = TableProps<T>['columns'];

type TablePaginationConfig = Exclude<GetProp<TableProps, 'pagination'>, boolean>;

interface DataType {
  name: string;
  gender: string;
  email: string;
  id: string;
}

interface TableParams {
  pagination?: TablePaginationConfig;
  sortField?: SorterResult<any>['field'];
  sortOrder?: SorterResult<any>['order'];
  filters?: Parameters<GetProp<TableProps, 'onChange'>>[1];
}

const columns: ColumnsType<DataType> = [
  {
    title: 'Name',
    dataIndex: 'name',
    sorter: true,
    width: '20%',
  },
  {
    title: 'Gender',
    dataIndex: 'gender',
    filters: [
      { text: 'Male', value: 'male' },
      { text: 'Female', value: 'female' },
    ],
    width: '20%',
  },
  {
    title: 'Email',
    dataIndex: 'email',
  },
];

const MOCK_USERS: DataType[] = Array.from({ length: 100 }, (_, index) => {
  const id = String(index + 1);
  return {
    id,
    name: `User ${id}`,
    gender: index % 2 === 0 ? 'male' : 'female',
    email: `user${id}@design.example`,
  };
});

const App: React.FC = () => {
  const [data, setData] = useState<DataType[]>();
  const [loading, setLoading] = useState(false);
  const [tableParams, setTableParams] = useState<TableParams>({
    pagination: {
      current: 1,
      pageSize: 10,
    },
  });

  const fetchData = () => {
    setLoading(true);
    window.setTimeout(() => {
      const pageSize = tableParams.pagination?.pageSize ?? 10;
      const current = tableParams.pagination?.current ?? 1;
      let rows = [...MOCK_USERS];
      const gender = tableParams.filters?.gender;
      if (Array.isArray(gender) && gender.length) {
        rows = rows.filter((item) => gender.includes(item.gender));
      }
      if (tableParams.sortField === 'name' && tableParams.sortOrder) {
        rows.sort((a, b) =>
          tableParams.sortOrder === 'ascend'
            ? a.name.localeCompare(b.name)
            : b.name.localeCompare(a.name),
        );
      }
      const start = (current - 1) * pageSize;
      setData(rows.slice(start, start + pageSize));
      setLoading(false);
      setTableParams({
        ...tableParams,
        pagination: {
          ...tableParams.pagination,
          total: rows.length,
        },
      });
    }, 240);
  };

  useEffect(fetchData, [
    tableParams.pagination?.current,
    tableParams.pagination?.pageSize,
    tableParams?.sortOrder,
    tableParams?.sortField,
    JSON.stringify(tableParams.filters),
  ]);

  const handleTableChange: TableProps<DataType>['onChange'] = (pagination, filters, sorter) => {
    setTableParams({
      pagination,
      filters,
      sortOrder: Array.isArray(sorter) ? undefined : sorter.order,
      sortField: Array.isArray(sorter) ? undefined : sorter.field,
    });

    // `dataSource` is useless since `pageSize` changed
    if (pagination.pageSize !== tableParams.pagination?.pageSize) {
      setData([]);
    }
  };

  return (
    <Table<DataType>
      columns={columns}
      rowKey={(record) => record.id}
      dataSource={data}
      pagination={tableParams.pagination}
      loading={loading}
      onChange={handleTableChange}
    />
  );
};

export default App;
```
