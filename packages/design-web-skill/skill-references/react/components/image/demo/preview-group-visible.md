# Preview from one image

## Source

```tsx
import React from 'react';
import { Image } from '@sue/design-web-react';

const App: React.FC = () => (
  <Image.PreviewGroup
    items={[
      '/demo/photo-1.svg',
      '/demo/photo-1.svg',
      '/demo/photo-1.svg',
    ]}
  >
    <Image
      alt="webp image"
      width={200}
      src="/demo/photo-1.svg"
    />
  </Image.PreviewGroup>
);

export default App;
```
