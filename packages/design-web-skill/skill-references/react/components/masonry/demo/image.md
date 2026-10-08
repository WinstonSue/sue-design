# Image

## Source

```tsx
import React from 'react';
import { Masonry } from '@sue/design-web-react';

const imageList = [
  '/demo/photo-1.svg',
  '/demo/photo-2.svg',
  '/demo/photo-3.svg',
  '/demo/photo-4.svg',
  '/demo/photo-5.svg',
  '/demo/photo-6.svg',
  '/demo/photo-1.svg',
  '/demo/photo-2.svg',
  '/demo/photo-3.svg',
  '/demo/photo-4.svg',
  '/demo/photo-5.svg',
  '/demo/photo-6.svg',
  '/demo/photo-1.svg',
  '/demo/photo-2.svg',
  '/demo/photo-3.svg',
  '/demo/photo-4.svg',
];

const App = () => (
  <Masonry
    columns={4}
    gutter={16}
    items={imageList.map((img, index) => ({
      key: `item-${index}`,
      data: img,
    }))}
    itemRender={({ data }) => (
      <img src={`${data}?w=523&auto=format`} alt="sample" style={{ width: '100%' }} />
    )}
  />
);

export default App;
```
