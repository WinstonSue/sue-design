# Multiple image preview

## Source

```tsx
import React from 'react';
import { Image } from '@sue/design-web-react';

const App: React.FC = () => (
  <Image.PreviewGroup
    preview={{
      onChange: (current, prev) => console.log(`current index: ${current}, prev index: ${prev}`),
    }}
  >
    <Image
      alt="svg image"
      width={200}
      src="/demo/logo.svg"
    />
    <Image
      width={200}
      alt="svg image"
      src="/demo/logo-alt.svg"
    />
  </Image.PreviewGroup>
);

export default App;
```
