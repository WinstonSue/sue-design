import { CircleX } from 'lucide-react'
import React from 'react';
;
import { Flex, Tag } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Flex gap="small" align="center" wrap>
    <Tag closable closeIcon="Close">
      Tag1
    </Tag>
    <Tag closable closeIcon={<CircleX  />}>
      Tag2
    </Tag>
  </Flex>
);

export default App;
