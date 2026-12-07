import { createCache, StyleProvider } from '@ant-design/cssinjs';
import { Smile } from 'lucide-react';

import ConfigProvider from '..';
import { render } from '../../../tests/utils';
import { SueIcon } from '../../_util/icon';
import Button from '../../button';
import Divider from '../../divider';

describe('ConfigProvider.DynamicTheme', () => {
  beforeEach(() => {
    Array.from(document.querySelectorAll('style')).forEach((style) => {
      style.parentNode?.removeChild(style);
    });
  });

  it('customize primary color', () => {
    const { container } = render(
      <ConfigProvider
        theme={{
          token: {
            colorPrimary: '#f00000',
          },
        }}
      >
        <Button type="primary" />
      </ConfigProvider>,
    );

    expect(container.querySelector('.sue-btn')).toHaveStyle({
      '--sue-btn-color-base': 'var(--sue-color-primary)',
      '--sue-color-primary': '#f00000',
    });
  });

  it('not crash on null token', () => {
    expect(() => {
      render(
        <ConfigProvider
          theme={{
            token: null as any,
          }}
        />,
      );
    }).not.toThrow();
  });

  it('should support overriding aliasToken', () => {
    render(
      <ConfigProvider
        theme={{
          token: {
            colorSplit: 'blue',
          },
        }}
      >
        <Divider />
      </ConfigProvider>,
    );

    const dynamicStyles = Array.from(document.querySelectorAll('style[data-css-hash]'));

    expect(
      dynamicStyles.some((style) => {
        const { innerHTML } = style;
        return (
          innerHTML.includes('.sue-divider') &&
          innerHTML.includes('border-block-start:0 var(--sue-color-split)')
        );
      }),
    ).toBeTruthy();

    expect(
      dynamicStyles.some((style) => {
        const { innerHTML } = style;
        return innerHTML.includes('.css-var') && innerHTML.includes('--sue-color-split:blue');
      }),
    ).toBeTruthy();
  });

  it('should support iconPrefixCls', () => {
    const { container } = render(
      <ConfigProvider iconPrefixCls="test-icon">
          <SueIcon icon={Smile} />
      </ConfigProvider>,
    );

    expect(container.querySelector('.sue-icon')).toBeTruthy();

    const dynamicStyles = Array.from(document.querySelectorAll('style[data-css-hash]'));
    expect(
      dynamicStyles.some((style) => {
        const { innerHTML } = style;
        return innerHTML.includes('.test-icon');
      }),
    ).toBeTruthy();
  });

  it('icon styles should use cssVar key from theme config', () => {
    render(
      <ConfigProvider theme={{ cssVar: { key: 'custom-css-var' } }}>
          <SueIcon icon={Smile} />
      </ConfigProvider>,
    );

    const dynamicStyles = Array.from(document.querySelectorAll('style[data-css-hash]'));

    // Should have styles with the custom cssVar key
    expect(
      dynamicStyles.some((style) => {
        const { innerHTML } = style;
        return innerHTML.includes('.custom-css-var');
      }),
    ).toBeTruthy();

    // Should NOT have styles with the default css-var-root key
    // This ensures icon styles registered inside ConfigProvider use the correct context
    expect(
      dynamicStyles.some((style) => {
        const { innerHTML } = style;
        return innerHTML.includes('.css-var-root');
      }),
    ).toBeFalsy();
  });

  it('layer should affect icon', () => {
    render(
      <StyleProvider layer cache={createCache()}>
        <ConfigProvider>
          <SueIcon icon={Smile} />
        </ConfigProvider>
      </StyleProvider>,
    );

    const styles = Array.from(document.querySelectorAll('style'));
    const iconStyles = styles.filter((style) => style.textContent?.includes('.sue-icon'));
    expect(iconStyles.length).toBeGreaterThan(0);
    iconStyles.forEach((style) => {
      expect(style.textContent).toContain('@layer sue');
    });
  });
});
