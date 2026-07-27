import OriginDrawer from './Drawer';
import openDrawer from './open';
import useDrawer from './useDrawer';

export type { DrawerProps, DrawerResizableConfig, PushState } from './Drawer';
export type { DrawerPanelProps } from './DrawerPanel';
export type {
  DrawerConfigUpdate,
  DrawerFuncProps,
  DrawerHookAPI,
  DrawerInstance,
} from './useDrawer';
export type { DrawerOpenConfigUpdate, DrawerOpenProps } from './open';

export { useDrawer };

type DrawerType = typeof OriginDrawer & {
  useDrawer: typeof useDrawer;
  open: typeof openDrawer;
};

const Drawer = OriginDrawer as DrawerType;

Drawer.useDrawer = useDrawer;
Drawer.open = openDrawer;

export default Drawer;
