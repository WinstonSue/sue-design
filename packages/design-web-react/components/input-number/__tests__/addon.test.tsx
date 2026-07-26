import React from 'react';

import InputNumber from '..';
import Space from '../../space';
import { render } from '../../../tests/utils';

describe('addon', () => {
  it('disabled status when prefix is active', () => {
    const { container } = render(<InputNumber prefix="¥" defaultValue={100} disabled controls />);
    expect(container.querySelector('.ant-input-number-disabled')).toBeTruthy();
  });

  it('disabled status when addon is active', () => {
    const { container } = render(
      <Space.Compact>
        <Space.Addon>Before</Space.Addon>
        <InputNumber prefix="¥" defaultValue={100} disabled controls />
        <Space.Addon>After</Space.Addon>
      </Space.Compact>,
    );
    expect(container.querySelector('.ant-space-addon-disabled')).toBeTruthy();
    expect(container.querySelector('.ant-input-number-disabled')).toBeTruthy();
  });
});
