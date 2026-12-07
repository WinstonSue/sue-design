import React from 'react';
import { Button, useDrawer } from '@w-sue/design-web-react';

/**
 * Vue uses static `Drawer.open`. React exposes the same imperative flow via `useDrawer`.
 */
const App: React.FC = () => {
  const [drawer, contextHolder] = useDrawer();

  const openDrawer = () => {
    const instance = drawer.open({
      title: 'Static Drawer',
      content: 'This drawer is created by Drawer.open().',
    });

    setTimeout(() => {
      instance.update((prevConfig) => ({
        ...prevConfig,
        title: 'Updated Static Drawer',
        content: 'The content was updated by instance.update().',
      }));
    }, 1000);

    setTimeout(() => {
      instance.destroy();
    }, 2500);
  };

  return (
    <>
      {contextHolder}
      <Button type="primary" onClick={openDrawer}>
        Open with Drawer.open
      </Button>
    </>
  );
};

export default App;
