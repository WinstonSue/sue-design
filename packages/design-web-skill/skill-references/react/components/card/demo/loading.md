# Loading card

## Source

```tsx
import { Ellipsis, Pencil, Settings } from 'lucide-react'
import React, { useState } from 'react';
;
import { Avatar, Card, Flex, Switch } from '@sue/design-web-react';

const actions: React.ReactNode[] = [
  <Pencil key="edit" />,
  <Settings key="setting" />,
  <Ellipsis key="ellipsis" />,
];

const App: React.FC = () => {
  const [loading, setLoading] = useState<boolean>(true);
  return (
    <Flex gap="medium" align="start" vertical>
      <Switch checked={!loading} onChange={(checked) => setLoading(!checked)} />
      <Card loading={loading} actions={actions} style={{ minWidth: 300 }}>
        <Card.Meta
          avatar={<Avatar src="/demo/avatar.svg" />}
          title="Card title"
          description={
            <>
              <p>This is the description</p>
              <p>This is the description</p>
            </>
          }
        />
      </Card>
      <Card loading={loading} actions={actions} style={{ minWidth: 300 }}>
        <Card.Meta
          avatar={<Avatar src="/demo/avatar-2.svg" />}
          title="Card title"
          description={
            <>
              <p>This is the description</p>
              <p>This is the description</p>
            </>
          }
        />
      </Card>
    </Flex>
  );
};

export default App;
```
