import * as React from 'react';
import { render, unmount } from '@rc-component/util';

import { isFunction } from '../_util/is';
import warning from '../_util/warning';
import ConfigProvider, { globalConfig, warnContext } from '../config-provider';
import type { DrawerConfigUpdate, DrawerFuncProps, DrawerInstance } from './useDrawer';
import HookDrawer from './useDrawer/HookDrawer';
import type { HookDrawerRef } from './useDrawer/HookDrawer';

export type DrawerOpenProps = DrawerFuncProps;

export type DrawerOpenConfigUpdate =
  | DrawerOpenProps
  | ((prevConfig: DrawerOpenProps) => DrawerOpenProps);

export default function open(config: DrawerOpenProps): DrawerInstance {
  const global = globalConfig();

  if (process.env.NODE_ENV !== 'production') {
    if (!global.holderRender) {
      warnContext('Drawer');
    }
    if (config.getContainer === false) {
      warning(
        false,
        'Drawer',
        'Static method not support `getContainer` to be `false` since it do not have context env.',
      );
    }
  }

  const container = document.createElement('div');

  const drawerRef = React.createRef<HookDrawerRef>();
  let currentConfig = { ...config } as DrawerOpenProps;
  let cancelled = false;
  let mounted = false;
  let removed = false;
  let timeoutId: ReturnType<typeof setTimeout>;

  function removeContainer() {
    if (removed) {
      return;
    }
    removed = true;
    container.parentNode?.removeChild(container);
  }

  function destroyDOM() {
    clearTimeout(timeoutId);
    if (!mounted) {
      removeContainer();
      return;
    }
    mounted = false;
    unmount(container).then(() => {
      removeContainer();
    });
  }

  function scheduleRender() {
    clearTimeout(timeoutId);
    if (cancelled) {
      return;
    }

    /**
     *
     * Sync render blocks React event. Let's make this async.
     */
    timeoutId = setTimeout(() => {
      if (cancelled) {
        removeContainer();
        return;
      }
      if (!container.parentNode) {
        document.body.appendChild(container);
      }
      mounted = true;

      const rootPrefixCls = global.getRootPrefixCls();
      const iconPrefixCls = global.getIconPrefixCls();
      const theme = global.getTheme();
      const dom = (
        <HookDrawer
          config={currentConfig}
          ref={drawerRef}
          afterClose={destroyDOM}
        />
      );

      render(
        <ConfigProvider prefixCls={rootPrefixCls} iconPrefixCls={iconPrefixCls} theme={theme}>
          {isFunction(global.holderRender) ? global.holderRender(dom) : dom}
        </ConfigProvider>,
        container,
      );
    });
  }

  function update(configUpdate: DrawerConfigUpdate) {
    if (cancelled) {
      return;
    }
    currentConfig =
      typeof configUpdate === 'function'
        ? configUpdate(currentConfig)
        : { ...currentConfig, ...configUpdate };
    drawerRef.current?.update(currentConfig);
  }

  scheduleRender();

  return {
    destroy: () => {
      if (cancelled) {
        return;
      }
      cancelled = true;
      clearTimeout(timeoutId);
      if (drawerRef.current) {
        drawerRef.current.destroy();
        return;
      }
      destroyDOM();
    },
    update,
  };
}
