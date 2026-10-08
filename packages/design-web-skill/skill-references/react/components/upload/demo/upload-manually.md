# Upload manually

## Source

```tsx
import { Upload as UploadIcon } from 'lucide-react'
import React, { useState } from 'react';
;
import { Button, message, Upload } from '@sue/design-web-react';
import type { UploadFile, UploadProps } from '@sue/design-web-react';

const App: React.FC = () => {
  const [messageApi, contextHolder] = message.useMessage();
  const [fileList, setFileList] = useState<UploadFile[]>([]);
  const [uploading, setUploading] = useState(false);

  const handleUpload = () => {
    setUploading(true);
    new Promise((resolve) => {
      window.setTimeout(resolve, 240);
    })
      .then(() => {
        setFileList([]);
        messageApi.success('upload successfully.');
      })
      .catch(() => {
        messageApi.error('upload failed.');
      })
      .finally(() => {
        setUploading(false);
      });
  };

  const props: UploadProps = {
    onRemove: (file) => {
      const index = fileList.indexOf(file);
      const newFileList = fileList.slice();
      newFileList.splice(index, 1);
      setFileList(newFileList);
    },
    beforeUpload: (file) => {
      setFileList([...fileList, file]);

      return false;
    },
    fileList,
  };

  return (
    <>
      {contextHolder}
      <Upload {...props}>
        <Button icon={<UploadIcon  />}>Select File</Button>
      </Upload>
      <Button
        type="primary"
        onClick={handleUpload}
        disabled={fileList.length === 0}
        loading={uploading}
        style={{ marginTop: 16 }}
      >
        {uploading ? 'Uploading' : 'Start Upload'}
      </Button>
    </>
  );
};

export default App;
```
