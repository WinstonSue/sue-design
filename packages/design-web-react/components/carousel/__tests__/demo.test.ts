import { createElement } from 'react';

import demoTest, { rootPropsTest } from '../../../tests/shared/demoTest';

demoTest('carousel', { testRootProps: false });

rootPropsTest('carousel', undefined, {
  props: {
    children: [
      createElement('div', { key: 'first' }, 'First slide'),
      createElement('div', { key: 'second' }, 'Second slide'),
    ],
  },
  afterRender: (container) => {
    expect(container.querySelector('.sue-carousel')).toHaveAttribute('id', 'test-id');
  },
});
