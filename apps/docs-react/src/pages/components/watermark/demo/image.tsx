import React from 'react';
import { Watermark } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Watermark
    height={30}
    width={130}
    image="/demo/watermark.svg"
  >
    <div style={{ height: 500 }} />
  </Watermark>
);

export default App;
