import * as React from 'react';

import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('select', {
  skip: ['render-panel.tsx', 'component-token.tsx'],
  testRootProps: false,
});

rootPropsTest('select', (Select, props) => <Select {...props} />, {
  findRootElements: () => document.querySelectorAll('.sue-select, .sue-select-dropdown'),
  expectCount: 2,
});
