import * as React from 'react';

import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';
import Space from '../../space';

demoTest('input-number', {
  skip: ['debug-token.tsx'],
});

rootPropsTest(
  'input-number',
  (InputNumber, props) => (
    <Space.Compact>
      <Space.Addon>Bamboo</Space.Addon>
      <InputNumber {...props} />
    </Space.Compact>
  ),
  {
    name: 'input-number.addonBefore',
  },
);
rootPropsTest('input-number', (InputNumber, props) => <InputNumber {...props} prefix="Bamboo" />, {
  name: 'input-number.prefix',
});
