import React from 'react';
import { ConfigProvider, Form, Input } from '@w-sue/design-web-react';

const App: React.FC = () => {
  const { componentSize, componentDisabled } = ConfigProvider.useConfig();

  return (
    <>
      <Form.Item label="componentSize value">
        <Input value={componentSize} />
      </Form.Item>
      <Form.Item label="componentDisabled value">
        <Input value={String(componentDisabled)} disabled={componentDisabled} />
      </Form.Item>
    </>
  );
};

export default App;
