# Customize

## Source

```tsx
import React from 'react';
import { Button, Empty } from '@sue/design-web-react';
import Typography from '@/components/docs-typography';

const App: React.FC = () => (
  <Empty
    image="/demo/empty.svg"
    styles={{ image: { height: 60 } }}
    description={
      <Typography.Text>
        Customize <a href="#API">Description</a>
      </Typography.Text>
    }
  >
    <Button type="primary">Create Now</Button>
  </Empty>
);

export default App;
```
