import React from 'react';
import { Breadcrumb } from '@sue/design-web-react';

const items = [
  {
    title: 'Users',
  },
  {
    title: ':id',
    href: '',
  },
];

const App: React.FC = () => <Breadcrumb items={items} params={{ id: 1 }} />;

export default App;
