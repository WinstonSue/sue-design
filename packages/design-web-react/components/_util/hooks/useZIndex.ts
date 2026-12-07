import { useOverlayLayer } from '../overlayLayer';
export type ZIndexContainer = 'Modal' | 'Drawer' | 'Popover' | 'Popconfirm' | 'Tooltip' | 'Tour' | 'FloatButton';
export type ZIndexConsumer = 'SelectLike' | 'Dropdown' | 'DatePicker' | 'Menu' | 'ImagePreview';
/** Retained for internal style compatibility; these are policies, not final z-indexes. */
export const CONTAINER_MAX_OFFSET = 1000;
export const containerBaseZIndexOffset = { Modal: 1000, Drawer: 1000, Tour: 1000, Popover: 1, Popconfirm: 1, Tooltip: 1, FloatButton: 1 };
export const consumerBaseZIndexOffset = { SelectLike: 1, Dropdown: 1, DatePicker: 1, Menu: 1, ImagePreview: 1000 };
export function useZIndex(type: ZIndexContainer | ZIndexConsumer, customZIndex?: number, open = false, onEscape?: (event: KeyboardEvent) => void) {
  const layer = useOverlayLayer({ open, managedMotion: ['Modal', 'Drawer', 'ImagePreview'].includes(type), zIndex: customZIndex, trap: ['Modal', 'Drawer', 'ImagePreview'].includes(type), kind: ['Modal', 'Drawer', 'Tour', 'ImagePreview'].includes(type) ? 'scope' : 'popup', onEscape });
  return [layer.zIndex, layer.session, layer] as const;
}
