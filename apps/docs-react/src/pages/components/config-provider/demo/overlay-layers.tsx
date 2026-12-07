import { useState } from 'react';
import { Button, ConfigProvider, Modal, Popover, Select, Space } from '@w-sue/design-web-react';

export default function OverlayLayers() {
  const [pageOpen, setPageOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [nextOpen, setNextOpen] = useState(false);
  const options = [{ value: 'First option' }, { value: 'Second option' }];
  return (
    <ConfigProvider theme={{ token: { zIndexPopupBase: 1000 } }}>
      <Space wrap>
        <Select open={pageOpen} onOpenChange={setPageOpen} options={options} style={{ width: 180 }} />
        <Button onClick={() => { setPageOpen(true); setModalOpen(true); }}>Open Modal above Select</Button>
      </Space>
      <Modal title="Modal scope" open={modalOpen} onCancel={() => setModalOpen(false)} footer={null}>
        <Space wrap>
          <Select options={options} style={{ width: 180 }} />
          <Popover trigger="click" content={<Select options={options} style={{ width: 180 }} />}>
            <Button>Nested panel</Button>
          </Popover>
          <Button onClick={() => setNextOpen(true)}>Open another Modal</Button>
        </Space>
        <Modal title="Next scope" open={nextOpen} onCancel={() => setNextOpen(false)} footer={null}>
          <Select options={options} style={{ width: 180 }} />
        </Modal>
      </Modal>
    </ConfigProvider>
  );
}
