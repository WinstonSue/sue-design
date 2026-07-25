import React from 'react';
import { ConfigProvider, Radio } from '@ylib/design-web-react';
import type { CheckboxGroupProps } from '@ylib/design-web-react/checkbox';

const options: CheckboxGroupProps<string | number>['options'] = [
  { value: 1, label: 'A' },
  { value: 2, label: 'B' },
  { value: 3, label: 'C' },
  { value: 4, label: 'D' },
];

const App: React.FC = () => (
  <ConfigProvider theme={{ token: { wireframe: true } }}>
    <Radio.Group value={1} options={options} />
    <br />
    <Radio.Group value={1} options={options} disabled />
  </ConfigProvider>
);

export default App;
