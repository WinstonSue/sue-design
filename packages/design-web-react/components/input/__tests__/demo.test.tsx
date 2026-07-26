import * as React from 'react';

import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';
import Space from '../../space';

demoTest('input', {
  skip: ['component-token.tsx'],
});

rootPropsTest(
  'input',
  (Input, props) => (
    <Space.Compact>
      <Space.Addon>Bamboo</Space.Addon>
      <Input {...props} />
      <Space.Addon>Light</Space.Addon>
    </Space.Compact>
  ),
  {
    name: 'addon',
  },
);

rootPropsTest('input', (Input, props) => <Input.Password {...props} />, {
  name: 'password',
});

rootPropsTest('input', (Input, props) => <Input.TextArea {...props} />, {
  name: 'textarea',
});
