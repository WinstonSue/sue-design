import React from 'react';
import { Avatar, Space } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Space>
    <Avatar shape="circle" src="/demo/not-exist.jpg">
      A
    </Avatar>
    <Avatar shape="circle" src="/demo/not-exist.jpg">
      ABC
    </Avatar>
  </Space>
);

export default App;
