import React from 'react';
import { UniqueProvider as RcUniqueProvider } from '@rc-component/trigger';
import type { BuildInPlacements } from '@rc-component/trigger';

import { isFunction } from '../../_util/is';
import type { GetProp } from '../../_util/type';
import MotionContent from './MotionContent';
import { getOverlayRegistry } from '../../_util/overlayLayer';
import type { OverlaySession } from '../../../../design-web-shared/src/overlayRegistry';

const emptySubscribe = () => () => {};
const emptySnapshot = () => 0;

function UniqueSource({ session, onSource, popupId, prefixCls, children }: React.PropsWithChildren<{
  session?: OverlaySession;
  popupId?: string;
  prefixCls?: string;
  onSource: (session?: OverlaySession) => void;
}>) {
  React.useLayoutEffect(() => {
    if (session && popupId) {
      const root = session.options.document?.getElementById(popupId)?.closest<HTMLElement>(`.${prefixCls}-unique-controlled`);
      if (root) session.element = root;
    }
    onSource(session);
  }, [session, onSource, popupId, prefixCls]);
  return children;
}

function popupSession(node: React.ReactNode): OverlaySession | undefined {
  let session: OverlaySession | undefined;
  React.Children.forEach(node, child => {
    if (session || !React.isValidElement(child)) return;
    const props = child.props as { session?: OverlaySession; children?: React.ReactNode };
    session = props.session ?? popupSession(props.children);
  });
  return session;
}

const cachedPlacements: [key: BuildInPlacements, target: BuildInPlacements] = [null!, null!];

function uniqueBuiltinPlacements(ori: BuildInPlacements): BuildInPlacements {
  if (cachedPlacements[0] !== ori) {
    const target: BuildInPlacements = {};
    Object.keys(ori).forEach((placement) => {
      target[placement] = {
        ...ori[placement],
        dynamicInset: false,
      };
    });
    cachedPlacements[0] = ori;
    cachedPlacements[1] = target;
  }
  return cachedPlacements[1];
}

const UniqueProvider: React.FC<React.PropsWithChildren> = ({ children }) => {
  const current = React.useRef<OverlaySession>();
  const onSource = React.useCallback((session?: OverlaySession) => {
    if (current.current === session) return;
    current.current?.setSuspended(true);
    current.current = session;
    session?.setSuspended(false);
  }, []);
  const registry = typeof document === 'undefined' ? undefined : getOverlayRegistry(document);
  // rc-trigger caches source options when opening. Refresh their numeric styles without
  // replacing its Portal, target, content or motion state when the shared registry moves.
  React.useSyncExternalStore(registry?.subscribe ?? emptySubscribe, registry?.getSnapshot ?? emptySnapshot, emptySnapshot);
  const renderPopup: GetProp<typeof RcUniqueProvider, 'postTriggerProps'> = (options) => {
    const { id, builtinPlacements, popup } = options;

    const popupEle = isFunction(popup) ? popup() : popup;

    const parsedPlacements = uniqueBuiltinPlacements(builtinPlacements!);
    const session = popupSession(popupEle);
    const zIndex = session?.getSnapshot().zIndex ?? options.zIndex;

    return {
      ...options,
      arrow: false as any,
      zIndex,
      popupStyle: { ...options.popupStyle, zIndex },
      uniqueContainerStyle: { ...options.uniqueContainerStyle, zIndex: zIndex === undefined ? undefined : zIndex - 1, pointerEvents: 'none' },
      popup: <UniqueSource session={session} onSource={onSource} popupId={React.isValidElement<{ id?: string }>(popupEle) ? popupEle.props.id : undefined} prefixCls={options.prefixCls}><MotionContent key={id}>{popupEle}</MotionContent></UniqueSource>,
      builtinPlacements: parsedPlacements,
    };
  };

  return <RcUniqueProvider postTriggerProps={renderPopup}>{children}</RcUniqueProvider>;
};

export default UniqueProvider;
