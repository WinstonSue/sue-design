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
  document.body.appendChild(container);

  const drawerRef = React.createRef<HookDrawerRef>();
  let currentConfig = { ...config } as DrawerOpenProps;
  let destroyed = false;
  let timeoutId: ReturnType<typeof setTimeout>;
  let actionQueue: VoidFunction[] = [];

  function destroyDOM() {
    if (destroyed) {
      return;
    }
    destroyed = true;
    clearTimeout(timeoutId);
    unmount(container).then(() => {
      container.parentNode?.removeChild(container);
    });
  }

  function getDrawerConfig() {
    return currentConfig;
  }

  function flushActionQueue() {
    if (actionQueue.length && drawerRef.current) {
      const queue = [...actionQueue];
      actionQueue = [];
      queue.forEach((action) => action());
    }
  }

  function scheduleRender() {
    clearTimeout(timeoutId);

    /**
     * https://github.com/ant-design/ant-design/issues/23623
     *
     * Sync render blocks React event. Let's make this async.
     */
    timeoutId = setTimeout(() => {
      const rootPrefixCls = global.getRootPrefixCls();
      const iconPrefixCls = global.getIconPrefixCls();
      const theme = global.getTheme();

      const dom = (
        <HookDrawer
          config={getDrawerConfig()}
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

      flushActionQueue();
    });
  }

  function update(configUpdate: DrawerConfigUpdate) {
    currentConfig =
      typeof configUpdate === 'function'
        ? configUpdate(currentConfig)
        : { ...currentConfig, ...configUpdate };

    const updateAction = () => drawerRef.current?.update(getDrawerConfig());
    if (drawerRef.current) {
      updateAction();
    } else {
      actionQueue = [...actionQueue, updateAction];
    }
  }

  scheduleRender();

  return {
    destroy: () => {
      const destroyAction = () => drawerRef.current?.destroy();
      if (drawerRef.current) {
        destroyAction();
      } else {
        actionQueue = [...actionQueue, destroyAction];
      }
    },
    update,
  };
}
