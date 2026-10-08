# Default Files

## Source

```tsx
import { Upload as UploadIcon } from 'lucide-react'
import React from 'react';
;
import type { UploadProps } from '@sue/design-web-react';
import { Button, Upload } from '@sue/design-web-react';

const props: UploadProps = {
  action: '/upload',
  onChange({ file, fileList }) {
    if (file.status !== 'uploading') {
      console.log(file, fileList);
    }
  },
  defaultFileList: [
    {
      uid: '1',
      name: 'xxx.png',
      status: 'uploading',
      url: '/demo/placeholder.svg',
      percent: 33,
    },
    {
      uid: '2',
      name: 'yyy.png',
      status: 'done',
      url: '/demo/cover.svg',
    },
    {
      uid: '3',
      name: 'zzz.png',
      status: 'error',
      response: 'Server Error 500', // custom error message to show
      url: '/demo/logo.svg',
    },
  ],
};

const App: React.FC = () => (
  <Upload {...props}>
    <Button icon={<UploadIcon  />}>Upload</Button>
  </Upload>
);

export default App;
```
