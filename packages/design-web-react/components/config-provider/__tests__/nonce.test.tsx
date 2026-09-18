import React from 'react';
import { createCache, StyleProvider } from '@ant-design/cssinjs';
import { Smile } from 'lucide-react';

import ConfigProvider from '..';
import { render } from '../../../tests/utils';
import { SueIcon } from '../../_util/icon';
import Button from '../../button';

describe('ConfigProvider.Icon', () => {
  beforeEach(() => {
    expect(document.querySelectorAll('style')).toHaveLength(0);
  });

  afterEach(() => {
    document.querySelectorAll('style').forEach((style) => {
      style.parentNode?.removeChild(style);
    });
  });

  describe('csp', () => {
    it('raw', () => {
      render(
        <ConfigProvider csp={{ nonce: 'little' }}>
          <SueIcon icon={Smile} />
        </ConfigProvider>,
      );
      const styleNode = document.querySelector('style');
      expect(styleNode?.nonce).toBe('little');
    });

    it('mix with iconPrefixCls', () => {
      const { container } = render(
        <ConfigProvider iconPrefixCls="bamboo" csp={{ nonce: 'light' }}>
          <SueIcon icon={Smile} />
        </ConfigProvider>,
      );

      const styleNode = document.querySelector('style');

      expect(container.querySelector('.sue-icon')).toBeTruthy();
      expect(styleNode?.nonce).toBe('light');
    });
  });

  it('does not rewrite icon runtime style when cssinjs layer is enabled', () => {
    render(
      <StyleProvider layer cache={createCache()}>
        <ConfigProvider>
          <SueIcon icon={Smile} />
        </ConfigProvider>
      </StyleProvider>,
    );

    expect(
      Array.from(document.querySelectorAll('style')).some(
        (style) => style.innerHTML.includes('@layer antd') && style.innerHTML.includes('.sue-icon'),
      ),
    ).toBeTruthy();
  });

  it('cssinjs should support nonce', () => {
    render(
      <StyleProvider cache={createCache()}>
        <ConfigProvider csp={{ nonce: 'bamboo' }}>
          <Button />
        </ConfigProvider>
      </StyleProvider>,
    );

    const styleList = Array.from(document.querySelectorAll('style'));

    expect(styleList.length).toBeTruthy();
    styleList.forEach((style) => {
      expect(style.nonce).toBe('bamboo');
    });
  });
});
