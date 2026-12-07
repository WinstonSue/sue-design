import React from 'react';
import { Table } from '@w-sue/design-web-react';
import type { TableProps } from '@w-sue/design-web-react';
import { createStyles } from 'antd-style';

interface DataItem {
  key: string;
  name: string;
  age: number;
  address: string;
}

const useStyles = createStyles(({ token }) => ({
  headerStrong: {
    fontWeight: 600,
  },
  name: {
    color: token.colorLink,
  },
}));

const dataSource: DataItem[] = [
  {
    key: '1',
    name: 'John Brown',
    age: 32,
    address: 'New York No. 1 Lake Park',
  },
  {
    key: '2',
    name: 'Jim Green',
    age: 42,
    address: 'London No. 1 Lake Park',
  },
  {
    key: '3',
    name: 'Joe Black',
    age: 32,
    address: 'Sydney No. 1 Lake Park',
  },
];

const App: React.FC = () => {
  const { styles } = useStyles();

  const handleAction = (record: DataItem) => {
    console.log('Action:', record.name);
  };

  const columns: TableProps<DataItem>['columns'] = [
    {
      title: <span className={styles.headerStrong}>Name</span>,
      dataIndex: 'name',
      key: 'name',
      render: (text, record) => (
        <a className={styles.name} onClick={() => handleAction(record)}>
          {text}
        </a>
      ),
    },
    {
      title: 'Age',
      dataIndex: 'age',
      key: 'age',
    },
    {
      title: 'Address',
      dataIndex: 'address',
      key: 'address',
    },
    {
      title: 'Action',
      key: 'action',
      render: (_, record) => <a onClick={() => handleAction(record)}>Action</a>,
    },
  ];

  return <Table columns={columns} dataSource={dataSource} />;
};

export default App;
