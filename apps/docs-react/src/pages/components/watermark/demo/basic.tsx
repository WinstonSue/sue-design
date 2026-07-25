import React from 'react';
import { Watermark } from '@ylib/design-web-react';

const App: React.FC = () => (
  <Watermark content="Ant Design">
    <div style={{ height: 500 }} />
  </Watermark>
);

export default App;
