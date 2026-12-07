import React, { useState } from 'react';
import { Button, Drawer, Flex, Space } from '@w-sue/design-web-react';

/**
 * Vue uses Flex `container="full|fill|fixed"`. React Flex has no `container` prop;
 * this demo uses flex styles for the same bottom-actions layout.
 */
const App: React.FC = () => {
  const [open, setOpen] = useState(false);

  const showDrawer = () => {
    setOpen(true);
  };

  const onClose = () => {
    setOpen(false);
  };

  return (
    <>
      <Button type="primary" onClick={showDrawer}>
        Open
      </Button>
      <Drawer
        title="Drawer with bottom actions"
        size={480}
        open={open}
        onClose={onClose}
        styles={{
          body: {
            padding: 0,
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            overflow: 'hidden',
          },
        }}
      >
        <Flex vertical style={{ height: '100%' }}>
          <Flex vertical style={{ flex: 1, overflow: 'auto', padding: 24 }}>
            {Array.from({ length: 20 }, (_, index) => (
              <p key={index}>Scrollable content line {index + 1}</p>
            ))}
          </Flex>
          <Flex
            justify="flex-end"
            style={{
              flex: '0 0 auto',
              padding: '8px 24px',
              borderTop: '1px solid var(--ant-color-split, #f0f0f0)',
            }}
          >
            <Space>
              <Button onClick={onClose}>Cancel</Button>
              <Button type="primary" onClick={onClose}>
                Submit
              </Button>
            </Space>
          </Flex>
        </Flex>
      </Drawer>
    </>
  );
};

export default App;
