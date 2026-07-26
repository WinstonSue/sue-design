import React from 'react';
import { Breadcrumb } from '@sue/design-web-react';

const menuItems = [
  {
    key: '1',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="http://www.alipay.com/">
        General
      </a>
    ),
  },
  {
    key: '2',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="http://www.taobao.com/">
        Layout
      </a>
    ),
  },
  {
    key: '3',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="http://www.tmall.com/">
        Navigation
      </a>
    ),
  },
];

/** Equivalent JSX usage of Vue SFC `Breadcrumb.Item` / `Breadcrumb.Separator`. */
const App: React.FC = () => (
  <Breadcrumb
    separator=""
    items={[
      { title: 'Antdv Next' },
      { type: 'separator', separator: '>' },
      { title: <a href="">Component</a> },
      { type: 'separator' },
      {
        title: <a href="">General</a>,
        menu: { items: menuItems },
      },
      { type: 'separator' },
      { title: 'Button' },
    ]}
  />
);

export default App;
