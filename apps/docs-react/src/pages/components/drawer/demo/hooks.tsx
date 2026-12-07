import React from 'react';
import { Button, useDrawer } from '@w-sue/design-web-react';

const App: React.FC = () => {
  const [drawer, contextHolder] = useDrawer();

  const openDrawer = () => {
    const instance = drawer.open({
      title: 'Hook Drawer',
      content: 'Loading details...',
    });

    setTimeout(() => {
      instance.update({
        title: 'Hook Drawer Updated',
        content: 'Details loaded.',
      });

      setTimeout(() => {
        instance.destroy();
      }, 1000);
    }, 1000);
  };

  return (
    <>
      {contextHolder}
      <Button type="primary" onClick={openDrawer}>
        Open with hooks
      </Button>
    </>
  );
};

export default App;
