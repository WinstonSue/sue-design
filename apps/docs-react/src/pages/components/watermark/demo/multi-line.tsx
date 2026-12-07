import React from 'react';
import { Watermark } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Watermark content={['Sue Design', { text: 'Happy Working', font: { fontSize: 12 } }]}>
    <div style={{ height: 500 }} />
  </Watermark>
);

export default App;
