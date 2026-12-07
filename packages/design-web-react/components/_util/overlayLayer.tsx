import * as React from 'react';
import { getNodeRef, supportNodeRef, useComposeRef } from '@rc-component/util';
import { OverlaySession } from '../../../design-web-shared/src/overlayRegistry';
import type { OverlayKind } from '../../../design-web-shared/src/overlayRegistry';
import useToken from '../theme/useToken';
import ZIndexContext from './zindexContext';

export { getOverlayRegistry } from '../../../design-web-shared/src/overlayRegistry';
export const PureOverlayContext = React.createContext(false);
const useCommitEffect = typeof window === 'undefined' ? React.useEffect : React.useLayoutEffect;
export function useOverlayLayer(options: {
  open: boolean; managedMotion?: boolean; trap?: boolean; kind?: OverlayKind; zIndex?: number; passive?: boolean;
  onEscape?: (event: KeyboardEvent) => void; getDocument?: () => Document | undefined;
}) {
  const [, token] = useToken();
  const parent = React.useContext(ZIndexContext)?.session;
  const pure = React.useContext(PureOverlayContext);
  const [session] = React.useState(() => new OverlaySession());
  const epoch = React.useRef(0);
  session.configure({ ...options, kind: options.kind ?? 'popup', open: options.open && !pure,
    base: token.zIndexPopupBase, parent: pure ? undefined : parent, document: options.getDocument?.() ?? (typeof document === 'undefined' ? undefined : document) });
  const snapshot = React.useSyncExternalStore(session.subscribe, session.getSnapshot, session.getServerSnapshot);
  useCommitEffect(() => { session.sync(); });
  React.useEffect(() => {
    if (session.options.open || !session.active || options.managedMotion) return;
    const generation = session.generation;
    const root = session.element;
    const finish = () => { if (!session.options.open) session.release(generation); };
    const end = (event: Event) => { if (event.target === root) finish(); };
    root?.addEventListener('animationend', end);
    root?.addEventListener('transitionend', end);
    const duration = (value: string) => Math.max(0, ...value.split(',').map(part => parseFloat(part) * (part.trim().endsWith('ms') ? 1 : 1000) || 0));
    const css = root ? getComputedStyle(root) : undefined;
    const ms = Math.max(token.motion === false ? 0 : duration(token.motionDurationSlow), css ? Math.max(duration(css.animationDuration) + duration(css.animationDelay), duration(css.transitionDuration) + duration(css.transitionDelay)) : 0);
    const timer = setTimeout(finish, ms + 32);
    return () => { clearTimeout(timer); root?.removeEventListener('animationend', end); root?.removeEventListener('transitionend', end); };
  }, [options.open, options.managedMotion, session, token.motionDurationSlow, token.motion]);
  useCommitEffect(() => {
    epoch.current++;
    return () => {
      const current = ++epoch.current;
      queueMicrotask(() => { if (epoch.current === current) session.dispose(); });
    };
  }, [session]);
  const afterOpenChange = (visible: boolean, generation = session.generation) => { if (!visible && !session.options.open) session.release(generation); };
  return { session, zIndex: snapshot.zIndex, allowed: session.allowed, interactive: snapshot.interactive,
    afterOpenChange, release: session.release,
    wrapPopup: (children: React.ReactNode) => <OverlayPopupContent session={session}>{children}</OverlayPopupContent>,
    wrap: (children: React.ReactNode) => <OverlayLayerProvider session={session}>{children}</OverlayLayerProvider> };
}

/** Mirror the public controlled/uncontrolled contract without emitting callbacks on prop changes. */
export function usePopupState(open: boolean | undefined, defaultOpen = false, onChange?: (open: boolean) => void) {
  const [internal, setInternal] = React.useState(defaultOpen);
  const value = open ?? internal;
  const change = (next: boolean) => { if (open === undefined) setInternal(next); onChange?.(next); };
  return [value, change] as const;
}

const OverlayPopupContent = React.forwardRef<HTMLElement, React.PropsWithChildren<{ session: OverlaySession }>>(
  ({ session, children }, ref) => {
    const snapshot = React.useSyncExternalStore(session.subscribe, session.getSnapshot, session.getServerSnapshot);
    useCommitEffect(() => {
      if (snapshot.zIndex === undefined || session.element?.isConnected) return;
      const doc = session.options.document;
      const candidates = doc?.querySelectorAll<HTMLElement>('[style]');
      if (candidates) session.element = Array.from(candidates).find(node => node.style.zIndex === String(snapshot.zIndex));
    }, [snapshot.zIndex, session]);

    // Trigger uses the popup ref for keyboard focus and must reach the original child.
    const canForwardRef = supportNodeRef(children);
    const mergedRef = useComposeRef(ref, canForwardRef ? getNodeRef(children) : null);
    const content = ref && canForwardRef
      ? React.cloneElement(children as React.ReactElement<{ ref?: React.Ref<HTMLElement> }>, { ref: mergedRef })
      : children;
    return <OverlayLayerProvider session={session}>{content}</OverlayLayerProvider>;
  },
);

export function OverlayFeedbackList({ node }: { node: React.ReactElement<any> }) {
  const props = node.props;
  const layer = useOverlayLayer({ open: !!props.configList?.length, kind: 'feedback', passive: true,
    zIndex: props.style?.zIndex ?? props.styles?.list?.zIndex });
  const keys = props.configList?.map((item: { key: React.Key }) => item.key) ?? [];
  const previous = React.useRef<React.Key[]>(keys);
  React.useEffect(() => {
    if (keys.some((key: React.Key) => !previous.current.includes(key))) layer.session.registry?.touch(layer.session);
    previous.current = keys;
  });
  return layer.wrapPopup(React.cloneElement(node, { style: { ...props.style, zIndex: layer.zIndex } }));
}

/** A changing snapshot keeps retained controlled descendants in sync across owner reopen. */
export function OverlayLayerProvider({ session, children }: React.PropsWithChildren<{ session: OverlaySession }>) {
  const snapshot = React.useSyncExternalStore(session.subscribe, session.getSnapshot, session.getServerSnapshot);
  const value = React.useMemo(() => ({ session, snapshot }), [session, snapshot]);
  return <ZIndexContext.Provider value={value}>{children}</ZIndexContext.Provider>;
}
