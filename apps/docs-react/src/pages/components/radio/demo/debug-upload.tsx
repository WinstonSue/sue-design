import React from 'react';
import { Checkbox, Radio, Space, Upload } from '@ylib/design-web-react';

const App: React.FC = () => (
  <Space>
    <Upload>
      <Radio>Radio</Radio>
    </Upload>
    <Upload>
      <Checkbox>Checkbox</Checkbox>
    </Upload>
  </Space>
);

export default App;
