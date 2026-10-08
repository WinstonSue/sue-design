# Customize preview file

## Source

```tsx
import { Upload as UploadIcon } from 'lucide-react'
import React from 'react';
;
import type { UploadProps } from '@sue/design-web-react';
import { Button, Upload } from '@sue/design-web-react';

const props: UploadProps = {
  action: '/upload',
  listType: 'picture',
  previewFile(file) {
    console.log('Your upload file:', file);
    return Promise.resolve('/demo/placeholder.svg');
  },
};

const App: React.FC = () => (
  <Upload {...props}>
    <Button icon={<UploadIcon  />}>Upload</Button>
  </Upload>
);

export default App;
```
