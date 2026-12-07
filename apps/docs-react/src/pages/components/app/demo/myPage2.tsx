import React from 'react';
import { App as AntApp, Button, Space } from '@w-sue/design-web-react';

const Page: React.FC = () => {
  const { message, notification } = AntApp.useApp();

  const showMessage = () => {
    message.success('Success!');
  };

  const showNotification = () => {
    notification.info({
      title: 'Notification',
      description: 'Hello, Sue Design!!',
    });
  };

  return (
    <Space wrap>
      <Button type="primary" onClick={showMessage}>
        Message for only one
      </Button>
      <Button type="primary" onClick={showNotification}>
        Notification for bottomLeft
      </Button>
    </Space>
  );
};

const App: React.FC = () => (
  <AntApp message={{ maxCount: 1 }} notification={{ placement: 'bottomLeft' }}>
    <Page />
  </AntApp>
);

export default App;
