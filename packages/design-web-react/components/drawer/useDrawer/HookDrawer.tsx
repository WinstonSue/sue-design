import * as React from 'react';

import type { DrawerProps } from '../Drawer';
import Drawer from '../Drawer';

export type DrawerFuncProps = Omit<DrawerProps, 'open' | 'onClose'> & {
  content?: React.ReactNode;
  onClose?: DrawerProps['onClose'];
};

export type DrawerConfigUpdate =
  | DrawerFuncProps
  | ((prevConfig: DrawerFuncProps) => DrawerFuncProps);

export interface HookDrawerProps {
  config: DrawerFuncProps;
  afterClose: () => void;
}

export interface HookDrawerRef {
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

if (process.env.NODE_ENV !== 'production') {
  HookDrawer.displayName = 'HookDrawer';
}

export default HookDrawer;
