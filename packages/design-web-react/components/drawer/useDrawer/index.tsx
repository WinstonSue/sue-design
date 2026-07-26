import * as React from 'react';

import { usePatchElement } from '../../_util/hooks';
import type { DrawerProps } from '../Drawer';
import Drawer from '../Drawer';

export type DrawerFuncProps = Omit<DrawerProps, 'open' | 'onClose'> & {
  content?: React.ReactNode;
  onClose?: DrawerProps['onClose'];
};

export type DrawerConfigUpdate =
  | DrawerFuncProps
  | ((prevConfig: DrawerFuncProps) => DrawerFuncProps);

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

interface HookDrawerProps {
  config: DrawerFuncProps;
  afterClose: () => void;
}

interface HookDrawerRef {
  destroy: () => void;
  update: (configUpdate: DrawerConfigUpdate) => void;
}

const HookDrawer = React.forwardRef<HookDrawerRef, HookDrawerProps>((props, ref) => {
  const [open, setOpen] = React.useState(true);
  const [config, setConfig] = React.useState(props.config);

  React.useImperativeHandle(ref, () => ({
    destroy: () => setOpen(false),
    update: (configUpdate) => {
      setConfig((prev) =>
        typeof configUpdate === 'function' ? configUpdate(prev) : { ...prev, ...configUpdate },
      );
    },
  }));

  const { content, onClose, afterOpenChange, ...rest } = config;

  return (
    <Drawer
      {...rest}
      open={open}
      onClose={(e) => {
        setOpen(false);
        onClose?.(e);
      }}
      afterOpenChange={(next) => {
        afterOpenChange?.(next);
        if (!next) {
          props.afterClose();
        }
      }}
    >
      {content ?? rest.children}
    </Drawer>
  );
});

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
        const drawerRef = React.createRef<HookDrawerRef>();
        let closePatch: VoidFunction | undefined;

        const drawer = (
          <HookDrawer
            key={`drawer-${uuid}`}
            config={config}
            ref={drawerRef}
            afterClose={() => closePatch?.()}
          />
        );

        closePatch = holderRef.current?.patchElement(drawer);

        const instance: DrawerInstance = {
          destroy: () => {
            const destroyAction = () => drawerRef.current?.destroy();
            if (drawerRef.current) {
              destroyAction();
            }
            else {
              setActionQueue((queue) => [...queue, destroyAction]);
            }
          },
          update: (newConfig) => {
            const updateAction = () => drawerRef.current?.update(newConfig);
            if (drawerRef.current) {
              updateAction();
            }
            else {
              setActionQueue((queue) => [...queue, updateAction]);
            }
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
