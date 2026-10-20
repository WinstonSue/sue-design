import * as React from 'react';
import { useContext } from '../context/useContext';
import TableContext from '../context/TableContext';
import { clampColumnWidth, readNumericWidth, measureColumnResizeState, COLUMN_RESIZE_STEP, COLUMN_RESIZE_STEP_LARGE } from '../columnResize';

export default function ColumnResizeHandle(props: {
  columnId: string;
  width?: number | string;
  minWidth?: number;
  maxWidth?: number;
  title?: string;
}) {
  const { columnResize, direction, prefixCls } = useContext(TableContext, ['columnResize', 'direction', 'prefixCls']);
  const [dragging, setDragging] = React.useState(false);
  const cleanupRef = React.useRef<(() => void) | undefined>();
  const latest = React.useRef({ columnResize, props });
  latest.current = { columnResize, props };
  React.useEffect(() => () => cleanupRef.current?.(), [props.columnId, !!columnResize]);

  function begin(handle: HTMLElement) {
    const host = handle.parentElement;
    const { snapshot, internal } = measureColumnResizeState(host?.closest('table'));
    columnResize?.onStart(snapshot, internal);
    return host?.getBoundingClientRect().width || host?.offsetWidth || columnResize?.getWidth?.(props.columnId) || readNumericWidth(props.width);
  }

  function onPointerDown(event: React.PointerEvent<HTMLElement>) {
    event.preventDefault();
    event.stopPropagation();
    if (cleanupRef.current || !columnResize || event.isPrimary === false || (event.pointerType === 'mouse' && event.button !== 0)) return;
    const handle = event.currentTarget;
    const doc = handle.ownerDocument;
    const startWidth = begin(handle);
    const startX = event.clientX;
    const pointerId = event.pointerId;
    let lastWidth = clampColumnWidth(startWidth, props);
    const previousSelect = doc.body.style.userSelect;
    const cleanup = () => {
      doc.removeEventListener('pointermove', move);
      doc.removeEventListener('pointerup', up);
      doc.removeEventListener('pointercancel', cancel);
      handle.removeEventListener('lostpointercapture', cancel);
      cleanupRef.current = undefined;
      if (handle.hasPointerCapture?.(pointerId)) handle.releasePointerCapture?.(pointerId);
      doc.body.style.userSelect = previousSelect;
    };
    const matches = (native: PointerEvent) => native.pointerId == null || native.pointerId === pointerId;
    const move = (native: PointerEvent) => {
      if (!matches(native)) return;
      native.preventDefault();
      const delta = (native.clientX - startX) * (direction === 'rtl' ? -1 : 1);
      lastWidth = latest.current.columnResize?.onResize(props.columnId, startWidth + delta) ?? lastWidth;
    };
    const up = (native: PointerEvent) => {
      if (!matches(native)) return;
      cleanup();
      setDragging(false);
      latest.current.columnResize?.onResizeEnd(props.columnId, lastWidth);
    };
    const cancel = (native: PointerEvent) => {
      if (!matches(native)) return;
      cleanup();
      setDragging(false);
    };
    cleanupRef.current = cleanup;
    doc.body.style.userSelect = 'none';
    doc.addEventListener('pointermove', move);
    doc.addEventListener('pointerup', up);
    doc.addEventListener('pointercancel', cancel);
    handle.addEventListener('lostpointercapture', cancel);
    setDragging(true);
    handle.focus({ preventScroll: true });
    try { handle.setPointerCapture?.(pointerId); } catch { /* The pointer may already be released. */ }
  }

  function onKeyDown(event: React.KeyboardEvent<HTMLElement>) {
    event.stopPropagation();
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    event.stopPropagation();
    if (cleanupRef.current) return;
    const startWidth = begin(event.currentTarget);
    const step = event.shiftKey ? COLUMN_RESIZE_STEP_LARGE : COLUMN_RESIZE_STEP;
    const sign = (event.key === 'ArrowRight' ? 1 : -1) * (direction === 'rtl' ? -1 : 1);
    const width = columnResize?.onResize(props.columnId, startWidth + sign * step);
    if (width != null) columnResize?.onResizeEnd(props.columnId, width);
  }

  function stop(event: React.SyntheticEvent) { event.stopPropagation(); event.preventDefault(); }
  const width = columnResize?.getWidth?.(props.columnId) || readNumericWidth(props.width) || undefined;
  return <span
    className={`${prefixCls}-column-resize-handle${dragging ? ` ${prefixCls}-column-resize-handle-active` : ''}`}
    role="separator" aria-orientation="vertical"
    aria-label={`${columnResize?.label || 'Resize column'}${props.title ? ` ${props.title}` : ''}`}
    aria-valuemin={props.minWidth ?? 40} aria-valuemax={props.maxWidth}
    aria-valuenow={width} aria-valuetext={width == null ? undefined : `${width}px`}
    tabIndex={0} onPointerDown={onPointerDown} onKeyDown={onKeyDown}
    onMouseDown={stop} onTouchStart={stop} onClick={stop}
  />;
}
