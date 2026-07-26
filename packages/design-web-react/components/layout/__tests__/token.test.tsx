import React from 'react';

import Layout from '..';
import { render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';
import Menu from '../../menu';

const { Header } = Layout;

describe('Layout.Token', () => {
  it('theme should work', () => {
    const { container } = render(
      <ConfigProvider
        theme={{
          components: {
            Layout: {
              headerBg: '#FF0000',
            },
            Menu: {
              itemBg: '#00FF00',
            },
          },
        }}
      >
        <Layout>
          <Header>
            <Menu
              mode="horizontal"
              defaultSelectedKeys={['2']}
              items={Array.from({ length: 15 }).map((_, index) => {
                const key = index + 1;
                return {
                  key,
                  label: `nav ${key}`,
                };
              })}
            />
          </Header>
        </Layout>
      </ConfigProvider>,
    );

    expect(container.querySelector('.ant-layout')).toHaveStyle({
      '--ant-layout-header-bg': '#FF0000',
    });
    expect(container.querySelector('.ant-menu')).toHaveStyle({
      '--ant-menu-item-bg': '#00FF00',
    });
  });
});
