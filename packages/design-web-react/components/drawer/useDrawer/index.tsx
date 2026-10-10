import * as React from 'react';

import { usePatchElement } from '../../_util/hooks';
import HookDrawer from './HookDrawer';
import type {
  DrawerConfigUpdate,
  DrawerFuncProps,
  HookDrawerRef,
} from './HookDrawer';

export type { DrawerConfigUpdate, DrawerFuncProps } from './HookDrawer';

export interface DrawerInstance {
  destroy: () => void;
  update: (configUpdate: DrawerConfigUpdate) => void;
}

export interface DrawerHookAPI {
  open: (config: DrawerFuncProps) => DrawerInstance;
}

interface ElementsHolderRef {
  patchElement: ReturnType<typeof usePatchElement>[1];
}

let uuid = 0;

const ElementsHolder = React.memo(
  React.forwardRef<ElementsHolderRef>((_props, ref) => {
    const [elements, patchElement] = usePatchElement();
    React.useImperativeHandle(ref, () => ({ patchElement }), [patchElement]);
    return <>{elements}</>;
  }),
);

export default function useDrawer(): readonly [DrawerHookAPI, React.ReactElement] {
  const holderRef = React.useRef<ElementsHolderRef>(null);
  const [actionQueue, setActionQueue] = React.useState<VoidFunction[]>([]);

  React.useEffect(() => {
    if (actionQueue.length) {
      actionQueue.forEach((action) => action());
      setActionQueue([]);
    }
  }, [actionQueue]);

  const api = React.useMemo<DrawerHookAPI>(
    () => ({
      open(config) {
        uuid += 1;
        const key = `drawer-${uuid}`;
        const drawerRef = React.createRef<HookDrawerRef>();
        let latestConfig = config;
        let closePatch: VoidFunction | undefined;
        let cancelled = false;
        let mounted = false;

        const mount = () => {
          if (cancelled) {
            return;
          }
          mounted = true;
          const drawer = (
            <HookDrawer
              key={key}
              config={latestConfig}
              ref={drawerRef}
              afterClose={() => closePatch?.()}
            />
          );
          closePatch = holderRef.current?.patchElement(drawer);
        };

        setActionQueue((queue) => [...queue, mount]);

        const instance: DrawerInstance = {
          destroy: () => {
            if (cancelled) {
              return;
            }
            cancelled = true;
            if (drawerRef.current) {
              drawerRef.current.destroy();
              return;
            }
            if (mounted) {
              setActionQueue((queue) => [...queue, () => drawerRef.current?.destroy()]);
            }
          },
          update: (newConfig) => {
            if (cancelled) {
              return;
            }
            latestConfig =
              typeof newConfig === 'function' ? newConfig(latestConfig) : { ...latestConfig, ...newConfig };
            drawerRef.current?.update(latestConfig);
          },
        };

        return instance;
      },
    }),
    [],
  );

  const contextHolder = <ElementsHolder key="drawer-holder" ref={holderRef} />;

  return [api, contextHolder] as const;
}
