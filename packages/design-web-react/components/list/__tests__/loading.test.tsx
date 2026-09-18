import { Loader2 } from 'lucide-react'
import React from 'react';
;

import List from '..';
import { render } from '../../../tests/utils';

describe('List', () => {
  it('renders empty loading', () => {
    const loading = { spinning: true };
    const { container: wrapper } = render(
      <List loading={loading} dataSource={[]} renderItem={() => <List.Item />} />,
    );
    expect(wrapper.querySelectorAll('.ant-list-empty-text')).toHaveLength(0);
  });

  it('renders object loading', () => {
    const loading = {
      spinning: true,
    };
    const { container: wrapper } = render(
      <List loading={loading} dataSource={[1]} renderItem={() => <List.Item />} />,
    );
    expect(wrapper.querySelectorAll('.ant-spin-spinning')).toHaveLength(1);
  });

  it('renders object loading with indicator', () => {
    const antIcon = <Loader2 style={{ fontSize: 24 }} spin />;

    const loading = {
      spinning: true,
      indicator: antIcon,
    };
    const { container: wrapper } = render(
      <List loading={loading} dataSource={[1]} renderItem={() => <List.Item />} />,
    );
    expect(wrapper.querySelectorAll('.lucide-loader-2')).toHaveLength(1);
  });
});
