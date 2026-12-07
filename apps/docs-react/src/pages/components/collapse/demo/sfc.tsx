import React, { useState } from 'react';
import { Collapse, Tag } from '@w-sue/design-web-react';

/** Equivalent JSX usage of Vue SFC `Collapse.Panel`. */
const App: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string | string[]>(['1']);

  return (
    <Collapse activeKey={activeKey} onChange={setActiveKey}>
      <Collapse.Panel key="1" header="This is panel header 1">
        <p>
          A dog is a type of domesticated animal. Known for its loyalty and faithfulness.
        </p>
      </Collapse.Panel>
      <Collapse.Panel
        key="2"
        header={<span>This is panel header 2</span>}
        extra={<Tag color="blue">Extra</Tag>}
      >
        <p>It can be found as a welcome guest in many households across the world.</p>
      </Collapse.Panel>
    </Collapse>
  );
};

export default App;
