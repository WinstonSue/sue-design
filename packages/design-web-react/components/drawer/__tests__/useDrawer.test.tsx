import React from 'react';

import type { DrawerHookAPI } from '..';
import Drawer, { useDrawer } from '..';
import ConfigProvider from '../../config-provider';
import { act, fireEvent, render, waitFakeTimer } from '../../../tests/utils';

async function waitDrawerRender() {
  await act(async () => {
    jest.runAllTimers();
  });
}

function triggerMotion() {
  act(() => {
    jest.runAllTimers();
  });

  const mask = document.querySelector('.sue-drawer-mask');
  if (mask) {
    fireEvent.animationEnd(mask);
  }

  const panel = document.querySelector('.sue-drawer-section');
  if (panel) {
    fireEvent.animationEnd(panel);
  }

  const contentWrapper = document.querySelector('.sue-drawer-content-wrapper');
  if (contentWrapper) {
    fireEvent.animationEnd(contentWrapper);
  }

  act(() => {
    jest.runAllTimers();
  });
}

describe('drawer.useDrawer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
    ConfigProvider.config({ theme: { token: { motion: false } } });
  });

  afterEach(async () => {
    ConfigProvider.config({ holderRender: undefined, theme: undefined });
    document.body.innerHTML = '';
    jest.clearAllTimers();
    jest.useRealTimers();
  });

  function mountDrawerHook(options: { prefixCls?: string } = {}) {
    let api!: DrawerHookAPI;

    const App: React.FC = () => {
      const [drawerApi, contextHolder] = useDrawer();
      api = drawerApi;

      if (options.prefixCls) {
        return <ConfigProvider prefixCls={options.prefixCls}>{contextHolder}</ConfigProvider>;
      }
      return <>{contextHolder}</>;
    };

    const wrapper = render(<App />);
    return {
      wrapper,
      getApi: () => api,
    };
  }

  it('opens drawer with title and content', async () => {
    const { wrapper, getApi } = mountDrawerHook();

    act(() => {
      getApi().open({
        title: 'Hook Drawer',
        content: <p className="hook-drawer-content">Content</p>,
      });
    });
    await waitDrawerRender();

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Hook Drawer');
    expect(document.querySelector('.hook-drawer-content')?.textContent).toBe('Content');

    wrapper.unmount();
  });

  it('destroys opened drawer', async () => {
    const { wrapper, getApi } = mountDrawerHook();
    let instance!: ReturnType<DrawerHookAPI['open']>;

    act(() => {
      instance = getApi().open({
        title: 'Destroy Drawer',
        content: 'Destroy content',
      });
    });
    await waitDrawerRender();

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Destroy Drawer');

    act(() => {
      instance.destroy();
    });
    triggerMotion();
    await waitFakeTimer();

    expect(document.querySelector('.sue-drawer-title')).toBeNull();

    wrapper.unmount();
  });

  it('updates opened drawer config', async () => {
    const { wrapper, getApi } = mountDrawerHook();
    let instance!: ReturnType<DrawerHookAPI['open']>;

    act(() => {
      instance = getApi().open({
        title: 'Before',
        content: <span className="drawer-before">Before content</span>,
      });
    });
    await waitDrawerRender();

    act(() => {
      instance.update({
        title: 'After',
        content: <span className="drawer-after">After content</span>,
      });
    });
    await waitDrawerRender();

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('After');
    expect(document.querySelector('.drawer-before')).toBeNull();
    expect(document.querySelector('.drawer-after')?.textContent).toBe('After content');

    wrapper.unmount();
  });

  it('supports functional update', async () => {
    const { wrapper, getApi } = mountDrawerHook();
    let instance!: ReturnType<DrawerHookAPI['open']>;

    act(() => {
      instance = getApi().open({
        title: 'Functional Before',
        content: 'Before content',
      });
    });
    await waitDrawerRender();

    act(() => {
      instance.update((prev) => ({
        ...prev,
        title: 'Functional After',
        content: <span className="functional-after">After content</span>,
      }));
    });
    await waitDrawerRender();

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Functional After');
    expect(document.querySelector('.functional-after')?.textContent).toBe('After content');

    wrapper.unmount();
  });

  it('closes when close button is clicked and calls onClose', async () => {
    const onClose = jest.fn();
    const { wrapper, getApi } = mountDrawerHook();

    act(() => {
      getApi().open({
        title: 'Close Drawer',
        content: 'Close content',
        onClose,
      });
    });
    await waitDrawerRender();

    fireEvent.click(document.querySelector('.sue-drawer-close')!);
    triggerMotion();
    await waitFakeTimer();

    expect(onClose).toHaveBeenCalledTimes(1);
    expect(document.querySelector('.sue-drawer-title')).toBeNull();

    wrapper.unmount();
  });

  it('inherits prefixCls from ConfigProvider', async () => {
    const { wrapper, getApi } = mountDrawerHook({ prefixCls: 'custom' });

    act(() => {
      getApi().open({
        title: 'Prefix Drawer',
        content: 'Prefix content',
      });
    });
    await waitDrawerRender();

    expect(document.querySelector('.custom-drawer-title')?.textContent).toBe('Prefix Drawer');

    wrapper.unmount();
  });

  it('Drawer.open renders, updates and destroys drawer without context holder', async () => {
    let instance!: ReturnType<typeof Drawer.open>;

    act(() => {
      instance = Drawer.open({
        title: 'Static Drawer',
        content: <span className="static-drawer-before">Before content</span>,
      });
    });
    await waitDrawerRender();

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Static Drawer');
    expect(document.querySelector('.static-drawer-before')?.textContent).toBe('Before content');

    act(() => {
      instance.update({
        title: 'Updated Static Drawer',
        content: <span className="static-drawer-after">After content</span>,
      });
    });
    await waitDrawerRender();

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Updated Static Drawer');
    expect(document.querySelector('.static-drawer-before')).toBeNull();
    expect(document.querySelector('.static-drawer-after')?.textContent).toBe('After content');

    act(() => {
      instance.destroy();
    });
    triggerMotion();
    await waitFakeTimer();

    expect(document.querySelector('.sue-drawer-title')).toBeNull();
  });

  it('Drawer.open supports holderRender config', async () => {
    const holderRender = jest.fn((children: React.ReactNode) => (
      <div data-drawer-open-holder="true">{children}</div>
    ));
    ConfigProvider.config({ holderRender });

    let instance!: ReturnType<typeof Drawer.open>;

    act(() => {
      instance = Drawer.open({
        title: 'Holder Drawer',
        content: 'Holder content',
      });
    });
    await waitDrawerRender();

    expect(holderRender).toHaveBeenCalled();
    expect(document.querySelector('[data-drawer-open-holder="true"]')).toBeTruthy();
    expect(document.body.textContent).toContain('Holder Drawer');

    act(() => {
      instance.destroy();
    });
    triggerMotion();
    await waitFakeTimer();
    ConfigProvider.config({ holderRender: undefined });
  });

  it('exposes useDrawer on Drawer component', () => {
    expect(Drawer.useDrawer).toBe(useDrawer);
  });

  it('exposes open on Drawer component', () => {
    expect(typeof Drawer.open).toBe('function');
  });

  it('cancels a drawer destroyed before it mounts', async () => {
    let instance!: ReturnType<typeof Drawer.open>;
    act(() => {
      instance = Drawer.open({ title: 'Early', content: 'gone' });
      instance.destroy();
    });
    await waitDrawerRender();
    expect(document.querySelector('.sue-drawer')).toBeNull();
    expect(document.querySelector('.sue-drawer-mask')).toBeNull();
    expect(document.body.querySelectorAll('div').length).toBe(0);
    act(() => {
      instance.destroy();
      instance.update({ title: 'Reopen' });
    });
    await waitDrawerRender();
    expect(document.querySelector('.sue-drawer')).toBeNull();
  });

  it('keeps the latest config when updated before mount', async () => {
    let instance!: ReturnType<typeof Drawer.open>;
    act(() => {
      instance = Drawer.open({ title: 'First', content: 'old' });
      instance.update({ title: 'Latest', content: 'new' });
    });
    await waitDrawerRender();
    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Latest');
    expect(document.body.textContent).toContain('new');
    act(() => {
      instance.destroy();
    });
    triggerMotion();
    await waitFakeTimer();
  });

  it('ignores hook updates after an early destroy', async () => {
    const { wrapper, getApi } = mountDrawerHook();
    let instance!: ReturnType<DrawerHookAPI['open']>;
    act(() => {
      instance = getApi().open({ title: 'Hook early', content: 'x' });
      instance.destroy();
      instance.update({ title: 'Should not open' });
      instance.destroy();
    });
    await waitDrawerRender();
    expect(document.querySelector('.sue-drawer')).toBeNull();
    wrapper.unmount();
  });
});
