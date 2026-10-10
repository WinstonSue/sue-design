import * as React from 'react';

import ConfigProvider from '../../components/config-provider';
import { render } from '../utils';

export default function rtlTest(Component: React.ComponentType<any>, hydrate?: boolean) {
  void hydrate;
  describe('rtl render', () => {
    it('component should be rendered correctly in RTL direction', () => {
      const { container } = render(
        <ConfigProvider direction="rtl">
          <Component />
        </ConfigProvider>,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });
}
