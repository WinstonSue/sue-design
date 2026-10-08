# combination

## Source

```tsx
import React from 'react';
import { Button, Card, Flex } from '@sue/design-web-react';
import Typography from '@/components/docs-typography';

const cardStyle: React.CSSProperties = {
  width: 620,
};

const imgStyle: React.CSSProperties = {
  display: 'block',
  width: 273,
};

const App: React.FC = () => (
  <Card hoverable style={cardStyle} styles={{ body: { padding: 0, overflow: 'hidden' } }}>
    <Flex justify="space-between">
      <img
        draggable={false}
        alt="avatar"
        src="/demo/placeholder.svg"
        style={imgStyle}
      />
      <Flex vertical align="flex-end" justify="space-between" style={{ padding: 32 }}>
        <Typography.Title level={3}>
          “Sue Design is an enterprise-class UI design language and React UI library.”
        </Typography.Title>
        <Button type="primary" href="#" target="_blank">
          Get Started
        </Button>
      </Flex>
    </Flex>
  </Card>
);

export default App;
```
