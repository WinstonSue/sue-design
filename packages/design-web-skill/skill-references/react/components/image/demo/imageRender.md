# Custom preview render

## Source

```tsx
import React from 'react';
import { Image } from '@sue/design-web-react';

const App: React.FC = () => (
  <Image
    width={200}
    alt="basic image"
    preview={{
      imageRender: () => (
        <video
          muted
          width="100%"
          controls
          src="/demo/placeholder.svg"
        />
      ),
      actionsRender: () => null,
    }}
    src="/demo/placeholder.svg"
  />
);

export default App;
```
