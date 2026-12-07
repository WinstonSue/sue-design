import React from 'react';
import { Button, Modal } from '@w-sue/design-web-react';

/**
 * Vue has static `Modal.open` for a regular modal.
 * React has no `Modal.open`; this demo uses `Modal.info` + update/destroy for the same flow.
 */
const App: React.FC = () => {
  const openModal = () => {
    const instance = Modal.info({
      title: 'Static Modal',
      content: 'This modal is created by Modal.open().',
    });

    setTimeout(() => {
      instance.update((prevConfig) => ({
        ...prevConfig,
        title: 'Updated Static Modal',
        content: 'The content was updated by instance.update().',
      }));
    }, 1000);

    setTimeout(() => {
      instance.destroy();
    }, 2500);
  };

  return (
    <Button type="primary" onClick={openModal}>
      Open with Modal.open
    </Button>
  );
};

export default App;
