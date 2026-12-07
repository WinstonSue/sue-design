import React from 'react';
import { Breadcrumb } from '@w-sue/design-web-react';

const menuItems = [
  {
    key: '1',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="#">
        General
      </a>
    ),
  },
  {
    key: '2',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="#">
        Layout
      </a>
    ),
  },
  {
    key: '3',
    label: (
      <a target="_blank" rel="noopener noreferrer" href="#">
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
      { title: 'Sue Design' },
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
