import { Inbox, Plus, Upload as UploadIcon } from 'lucide-react'
import React from 'react';
;
import { Button, Space, Upload } from '@w-sue/design-web-react';
import type { UploadFile } from '@w-sue/design-web-react';

const { Dragger } = Upload;

const fileList: UploadFile[] = [
  {
    uid: '-1',
    name: 'image.png',
    status: 'done',
    url: '/demo/placeholder.svg',
  },
  {
    uid: '-2',
    name: 'image.png',
    status: 'done',
    url: '/demo/placeholder.svg',
  },
  {
    uid: '-xxx',
    percent: 50,
    name: 'image.png',
    status: 'uploading',
    url: '/demo/placeholder.svg',
  },
  {
    uid: '-5',
    name: 'image.png',
    status: 'error',
  },
];

const App: React.FC = () => {
  const uploadButton = (
    <button
      style={{ color: 'inherit', cursor: 'inherit', border: 0, background: 'none' }}
      type="button"
    >
      <Plus  />
      <div style={{ marginTop: 8 }}>Upload</div>
    </button>
  );

  return (
    <Space vertical>
      <Upload disabled>Click Text to Upload</Upload>
      <Upload disabled>
        <Button icon={<UploadIcon  />}>Click to Upload</Button>
      </Upload>
      <Upload name="avatar" listType="picture-card" fileList={fileList} disabled>
        {uploadButton}
      </Upload>
      <Upload name="avatar" listType="picture-circle" fileList={fileList} disabled>
        {uploadButton}
      </Upload>
      <Dragger disabled>
        <p className="ant-upload-drag-icon">
          <Inbox  />
        </p>
        <p className="ant-upload-text">Click or drag file to this area to upload</p>
        <p className="ant-upload-hint">
          Support for a single or bulk upload. Strictly prohibited from uploading company data or
          other banned files.
        </p>
      </Dragger>
    </Space>
  );
};

export default App;
