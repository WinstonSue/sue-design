# Custom Render Type

## Source

```tsx
import React from 'react';
import { QRCode, Space } from '@sue/design-web-react';

const App: React.FC = () => (
  <Space>
    <QRCode type="canvas" value="https://design.example" />
    <QRCode type="svg" value="https://design.example" />
  </Space>
);

export default App;
```
