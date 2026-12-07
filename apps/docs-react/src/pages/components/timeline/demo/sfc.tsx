import { Clock } from 'lucide-react'
import React from 'react';
;
import { Timeline } from '@w-sue/design-web-react';

/** Equivalent JSX usage of Vue SFC `Timeline.Item`. */
const App: React.FC = () => (
  <Timeline
    items={[
      {
        content: '测试',
      },
      {
        color: 'red',
        icon: <Clock  />,
        content: <div className="c-primary">测试</div>,
      },
    ]}
  />
);

export default App;
