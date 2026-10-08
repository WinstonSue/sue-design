# Custom Color

## Source

```tsx
import React from 'react';
import { QRCode, Space, theme } from '@sue/design-web-react';

const { useToken } = theme;

const App: React.FC = () => {
  const { token } = useToken();
  return (
    <Space>
      <QRCode value="https://design.example" color={token.colorSuccessText} />
      <QRCode
        value="https://design.example"
        color={token.colorInfoText}
        bgColor={token.colorBgLayout}
      />
    </Space>
  );
};

export default App;
```
