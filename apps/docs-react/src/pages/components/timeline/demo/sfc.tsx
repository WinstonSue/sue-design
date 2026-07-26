import React from 'react';
import { ClockCircleFilled } from '@ant-design/icons';
import { Timeline } from '@sue/design-web-react';

/** Equivalent JSX usage of Vue SFC `Timeline.Item`. */
const App: React.FC = () => (
  <Timeline
    items={[
      {
        content: '测试',
      },
      {
        color: 'red',
        icon: <ClockCircleFilled />,
        content: <div className="c-primary">测试</div>,
      },
    ]}
  />
);

export default App;
