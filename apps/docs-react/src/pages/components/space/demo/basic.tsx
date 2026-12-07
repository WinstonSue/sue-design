import { Upload as UploadIcon } from 'lucide-react'
import React from 'react';
;
import { Button, Popconfirm, Space, Upload } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Space>
    Space
    <Button type="primary">Button</Button>
    <Upload>
      <Button icon={<UploadIcon  />}>Click to Upload</Button>
    </Upload>
    <Popconfirm title="Are you sure delete this task?" okText="Yes" cancelText="No">
      <Button>Confirm</Button>
    </Popconfirm>
  </Space>
);

export default App;
