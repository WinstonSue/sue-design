import React from 'react';
import { describe, expect, it } from 'vitest';

import Layout from '..';
import { fireEvent, render } from '../../../tests/utils';

describe('Sider collapse trigger keyboard', () => {
  it('toggles from the keyboard and exposes expanded state', () => {
    const { container } = render(
      <Layout>
        <Layout.Sider collapsible defaultCollapsed={false}>
          content
        </Layout.Sider>
      </Layout>,
    );
    const trigger = container.querySelector('.sue-layout-sider-trigger') as HTMLElement;
    expect(trigger).toBeTruthy();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'Enter' });
    expect(container.querySelector('.sue-layout-sider-collapsed')).toBeTruthy();
    expect(trigger.getAttribute('aria-expanded')).toBe('false');
    fireEvent.keyDown(trigger, { key: ' ' });
    expect(container.querySelector('.sue-layout-sider-collapsed')).toBeNull();
    expect(trigger.getAttribute('aria-expanded')).toBe('true');
  });
});
