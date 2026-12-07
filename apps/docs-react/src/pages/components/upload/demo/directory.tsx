import { Upload as UploadIcon } from 'lucide-react'
import React from 'react';
;
import { Button, Upload } from '@w-sue/design-web-react';

const App: React.FC = () => (
  <Upload action="/upload" directory>
    <Button icon={<UploadIcon  />}>Upload Directory</Button>
  </Upload>
);

export default App;
