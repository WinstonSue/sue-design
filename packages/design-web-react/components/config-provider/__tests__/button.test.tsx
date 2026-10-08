import { Search as SearchIcon } from 'lucide-react'
import React from 'react';
;

import ConfigProvider from '..';
import { render } from '../../../tests/utils';
import Button from '../../button';

describe('ConfigProvider.button', () => {
  beforeEach(() => {
    (global as any).triggerProps = null;
  });

  it('ConfigProvider button style', () => {
    const { container } = render(
      <ConfigProvider>
        <Button style={{ fontSize: '14px' }} />
      </ConfigProvider>,
    );
    const item = container.querySelector<HTMLElement>('button');
    expect(item).toHaveStyle({ fontSize: '14px' });
  });

  it('ConfigProvider button className', () => {
    const { container } = render(
      <ConfigProvider>
        <Button className="custom-class" />
      </ConfigProvider>,
    );

    expect(container.querySelector('button')?.className.includes('custom-class')).toBe(true);
  });

  it('ConfigProvider button styles', () => {
    const { container } = render(
      <ConfigProvider button={{ styles: { icon: { fontSize: 14 } } }}>
        <Button icon={<SearchIcon  />} />
      </ConfigProvider>,
    );
    const item = container.querySelector<HTMLElement>('.sue-btn-icon');
    expect(item).toHaveStyle({ fontSize: '14px' });
  });

  it('ConfigProvider button classNames', () => {
    const { container } = render(
      <ConfigProvider button={{ classNames: { icon: 'icon-custom-class' } }}>
        <Button icon={<SearchIcon  />} />
      </ConfigProvider>,
    );

    expect(container.querySelector('.sue-btn-icon')?.className.includes('custom-class')).toBe(true);
  });
});
