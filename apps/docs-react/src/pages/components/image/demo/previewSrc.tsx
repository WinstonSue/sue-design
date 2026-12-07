import React from 'react';
import { Image } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Image
    width={200}
    alt="basic image"
    src="/demo/placeholder.svg"
    preview={{
      src: '/demo/placeholder.svg',
    }}
  />
);

export default App;
