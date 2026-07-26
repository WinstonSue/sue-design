import React from 'react';
import { SyncOutlined, UploadOutlined } from '@ant-design/icons';
import { ButtonLoading, Flex } from '@sue/design-web-react';

function delay() {
  return new Promise<void>((resolve) => {
    setTimeout(resolve, 2000);
  });
}

const App: React.FC = () => (
  <Flex gap="small" vertical>
    <Flex gap="small" wrap>
      <ButtonLoading type="primary" onClick={delay}>
        Submit
      </ButtonLoading>
      <ButtonLoading danger onClick={delay}>
        Delete
      </ButtonLoading>
      <ButtonLoading type="primary" icon={<UploadOutlined />} onClick={delay}>
        Upload
      </ButtonLoading>
      <ButtonLoading type="primary" icon={<SyncOutlined spin />} onClick={delay}>
        Custom Loading
      </ButtonLoading>
    </Flex>
    <ButtonLoading block type="primary" onClick={delay}>
      Block Submit
    </ButtonLoading>
  </Flex>
);

export default App;
