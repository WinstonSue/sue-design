import React from 'react';
import { Card } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Card
    style={{ width: 300 }}
    cover={<img alt="example" src="/demo/avatar.svg" />}
    actions={[<span key="setting">setting</span>, <span key="edit">edit</span>]}
  />
);

export default App;
