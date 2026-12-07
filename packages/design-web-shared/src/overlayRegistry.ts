import { overlayPolicy } from '../../design-spec/spec-assets/overlay';
/** Framework-independent overlay ownership and allocation. No DOM work during render/SSR. */
export type OverlayKind = 'popup' | 'scope' | 'feedback';
export interface OverlayOptions {
  open: boolean;
  kind: OverlayKind;
  base: number;
  zIndex?: number;
  parent?: OverlaySession;
  document?: Document;
  passive?: boolean;
  trap?: boolean;
  restore?: boolean;
  onEscape?: (event: KeyboardEvent) => void;
}
export interface OverlaySnapshot {
  zIndex: number | undefined;
  active: boolean;
  allowed: boolean;
  interactive: boolean;
}
const EMPTY: OverlaySnapshot = { zIndex: undefined, active: false, allowed: true, interactive: true };
const KEY = Symbol.for('@sue/design/overlay-registry/v1');

export class OverlaySession {
  readonly id = Symbol('overlay');
  options: OverlayOptions = { open: false, kind: 'popup', base: overlayPolicy.defaultBase };
  generation = 0;
  order = 0;
  active = false;
  disposed = false;
  suspended = false;
  private committedOpen = false;
  closing = false;
  priority = false;
  owner?: OverlaySession;
  registry?: OverlayRegistry;
  value?: number;
  element?: HTMLElement;
  restoreTarget?: HTMLElement | null;
  allocatedBase?: number;
  allocatedCustom?: number;
  private snapshot: OverlaySnapshot = EMPTY;
  private listeners = new Set<() => void>();
  // A session's local configuration may be prepared in render; allocation only happens on commit.
  configure(options: OverlayOptions) {
    // CSSStyleDeclaration may supply a numeric string, or a non-numeric value such as `auto`.
    const value: unknown = options.zIndex;
    const numeric = typeof value === 'number' ? value : typeof value === 'string' && value.trim() ? Number(value) : undefined;
    this.options = { ...options, zIndex: Number.isFinite(numeric) ? numeric : undefined };
  }
  get allowed(): boolean { return !this.suspended && (!this.options.parent || (!this.options.parent.disposed && this.options.parent.options.open && this.options.parent.allowed)); }
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  getSnapshot = () => this.snapshot;
  getServerSnapshot = () => EMPTY;
  publish(interactive = this.snapshot.interactive) {
    const next = { zIndex: this.value, active: this.active, allowed: this.allowed, interactive };
    if (Object.keys(next).some(key => next[key as keyof OverlaySnapshot] !== this.snapshot[key as keyof OverlaySnapshot])) {
      this.snapshot = next;
      return true;
    }
    return false;
  }
  notify() { this.listeners.forEach(listener => listener()); }
  activate = () => {
    if (this.disposed || !this.options.open || !this.allowed || !this.options.document) return;
    // React child layout effects run before parents. Reserve the owner before the child.
    this.options.parent?.activate();
    const registry = getOverlayRegistry(this.options.document);
    if (this.registry && this.registry !== registry) this.registry.release(this);
    this.registry = registry;
    registry.activate(this);
  };
  sync = () => {
    if (this.options.open && !this.committedOpen) this.suspended = false;
    this.committedOpen = this.options.open;
    if (this.options.open && this.allowed) this.activate();
    else if (this.active) { this.closing = true; this.registry?.update(); }
  };
  /** A unique host can display only one source, even when older sources stay controlled open. */
  setSuspended = (suspended: boolean) => {
    if (this.suspended === suspended) return;
    this.suspended = suspended;
    if (suspended) this.release();
    else this.sync();
    if (this.publish()) this.notify();
  };
  dispose = () => { this.disposed = true; this.options.open = false; this.release(); };
  release = (generation = this.generation) => {
    if (generation === this.generation) this.registry?.release(this);
  };
  isTop = () => this.registry?.top() === this;
}

export function getOverlayRegistry(doc: Document): OverlayRegistry {
  const host = doc as Document & { [KEY]?: OverlayRegistry };
  return host[KEY] ??= new OverlayRegistry(doc);
}

export class OverlayRegistry {
  readonly entries = new Map<symbol, OverlaySession>();
  private revision = 0;
  private listeners = new Set<() => void>();
  subscribe = (listener: () => void) => { this.listeners.add(listener); return () => { this.listeners.delete(listener); }; };
  getSnapshot = () => this.revision;
  private notifyRegistry() { this.revision++; this.listeners.forEach(listener => listener()); }
  private sequence = 0;
  private compositionEnd = -Infinity;
  private onCompositionEnd = () => { this.compositionEnd = Date.now(); };
  private onKeyDown = (event: KeyboardEvent) => {
    if (event.key !== 'Escape' || event.isComposing || event.defaultPrevented || Date.now() - this.compositionEnd < 200) return;
    const top = this.top();
    if (!top) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    if (!top.closing && top.allowed) top.options.onEscape?.(event);
  };
  private doc: Document;
  constructor(doc: Document) { this.doc = doc; }
  private listen(add: boolean) {
    const win = this.doc.defaultView;
    if (!win) return;
    if (add) {
      win.addEventListener('keydown', this.onKeyDown, true);
      win.addEventListener('focusin', this.onFocusIn);
      win.addEventListener('keydown', this.onTab, true);
      win.addEventListener('compositionend', this.onCompositionEnd);
    } else {
      win.removeEventListener('keydown', this.onKeyDown, true);
      win.removeEventListener('focusin', this.onFocusIn);
      win.removeEventListener('keydown', this.onTab, true);
      win.removeEventListener('compositionend', this.onCompositionEnd);
    }
  }
  private parentScope(layer: OverlaySession): OverlaySession | undefined {
    let parent = layer.options.parent;
    while (parent) {
      if (parent.active && parent.options.kind !== 'popup') return parent;
      parent = parent.options.parent;
    }
    return undefined;
  }
  private max(layers: OverlaySession[], base: number) { return Math.max(base, ...layers.map(layer => layer.value ?? base)); }
  activate(layer: OverlaySession) {
    if (layer.active && !layer.closing) { this.update(); return; }
    const retained = [...this.entries.values()].filter(item => {
      for (let parent = item.options.parent; parent; parent = parent.options.parent) if (parent === layer) return true;
      return false;
    }).sort((a, b) => a.order - b.order);
    const empty = !this.entries.size;
    layer.restoreTarget = this.doc.activeElement as HTMLElement | null;
    layer.generation++;
    layer.order = ++this.sequence;
    layer.active = true;
    layer.closing = false;
    layer.owner = this.parentScope(layer);
    layer.priority = layer.options.kind === 'feedback' || !!layer.options.parent?.priority;
    layer.value = undefined;
    layer.allocatedBase = layer.options.base;
    layer.allocatedCustom = layer.options.zIndex;
    this.entries.set(layer.id, layer);
    const lane = [...this.entries.values()].filter(item => item !== layer && !retained.includes(item) && item.priority === layer.priority);
    const peers = lane.filter(item => item.owner === layer.owner && item.options.kind === 'popup');
    const anchor = Math.max(layer.options.base, layer.owner?.value ?? layer.options.base);
    layer.value = layer.options.zIndex ?? (layer.options.kind === 'popup'
      ? Math.max(anchor + overlayPolicy.popup.baselineOffset, this.max(peers, anchor) + overlayPolicy.popup.step)
      : this.max(lane, anchor) + (layer.options.kind === 'scope' ? overlayPolicy.scope.step : overlayPolicy.feedback.step));
    // A reopened owner (including a unique host switching source) starts a new logical group.
    // Retained children follow it in order; old leave callbacks cannot release the new group.
    for (const child of retained) {
      child.generation++;
      child.order = ++this.sequence;
      child.closing = !child.options.open;
      if (child.options.zIndex === undefined) child.value = undefined;
    }
    if (empty) this.listen(true);
    this.update();
  }
  release(layer: OverlaySession) {
    if (!this.entries.has(layer.id)) return;
    const descendants = [...this.entries.values()].filter(item => {
      for (let parent = item.options.parent; parent; parent = parent.options.parent) if (parent === layer) return true;
      return false;
    });
    for (const item of [layer, ...descendants]) {
      this.entries.delete(item.id);
      item.active = false;
      item.closing = false;
      item.value = undefined;
      item.publish();
      item.notify();
    }
    if (!this.entries.size) { this.sequence = 0; this.listen(false); }
    this.update();
    this.notifyRegistry();
    if (layer.options.trap && layer.options.restore !== false && layer.element?.contains(this.doc.activeElement)) {
      const target = layer.restoreTarget;
      if (target?.isConnected && this.focusAllowed(target)) target.focus({ preventScroll: true });
      else this.focusFirst();
    }
  }
  touch(layer: OverlaySession) {
    let root = layer;
    while (root.owner?.priority) root = root.owner;
    root.order = ++this.sequence;
    this.update();
  }
  top() {
    return [...this.entries.values()].filter(item => !item.options.passive && item.allowed)
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0) || b.order - a.order)[0];
  }
  private focusOwner() {
    const front = [...this.entries.values()].filter(item => item.options.kind === 'scope' && item.options.open && item.allowed)
      .sort((a,b) => (b.value ?? 0) - (a.value ?? 0) || b.order - a.order)[0];
    // A newer scope owns focus even when it opts out of trapping (for example Tour).
    return front?.options.trap && front.element?.isConnected ? front : undefined;
  }
  private focusAllowed(target: Element | null) {
    const owner = this.focusOwner();
    if (!owner || !target || owner.element?.contains(target)) return true;
    return [...this.entries.values()].some(item => item.allowed && item.options.open && item.element?.contains(target) &&
      (item.priority || item.owner === owner || this.descendants(owner, [...this.entries.values()]).includes(item)));
  }
  private focusable(root: HTMLElement) {
    return Array.from(root.querySelectorAll<HTMLElement>('button:not([disabled]),a[href],input:not([disabled]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])'))
      .filter(node => !node.closest('[inert]') && !node.hidden && getComputedStyle(node).visibility !== 'hidden' && getComputedStyle(node).display !== 'none');
  }
  private focusFirst() {
    const root = this.focusOwner()?.element;
    if (root) (this.focusable(root)[0] ?? root).focus({ preventScroll: true });
  }
  private onFocusIn = (event: FocusEvent) => { if (!this.focusAllowed(event.target as Element)) this.focusFirst(); };
  private onTab = (event: KeyboardEvent) => {
    if (event.key !== 'Tab' || event.defaultPrevented) return;
    const root = this.focusOwner()?.element;
    if (!root || !root.contains(this.doc.activeElement)) return;
    const nodes = this.focusable(root);
    const target = event.shiftKey ? nodes[nodes.length-1] : nodes[0];
    if (!nodes.length || this.doc.activeElement === (event.shiftKey ? nodes[0] : nodes[nodes.length-1])) {
      event.preventDefault(); (target ?? root).focus({ preventScroll: true });
    }
  };
  private descendants(scope: OverlaySession, all: OverlaySession[]) {
    return all.filter(item => {
      for (let parent = item.owner; parent; parent = parent.owner) if (parent === scope) return true;
      return false;
    });
  }
  private shift(scope: OverlaySession, delta: number, all: OverlaySession[]) {
    for (const item of [scope, ...this.descendants(scope, all)]) {
      if (item.options.zIndex === undefined && item.value !== undefined) item.value += delta;
    }
  }
  update() {
    const all = [...this.entries.values()];
    // Owners may change when a shared Tooltip switches source, without remounting descendants.
    for (const item of all) {
      item.owner = this.parentScope(item);
      item.priority = item.options.kind === 'feedback';
      for (let parent = item.options.parent; parent; parent = parent.options.parent) {
        if (parent.options.kind === 'feedback') item.priority = true;
      }
    }
    // Synchronize absolute overrides, owner availability, and an explicitly changed theme baseline.
    for (const item of all) {
      if (item.options.zIndex !== undefined) item.value = item.options.zIndex;
      else if (item.allocatedCustom !== undefined || item.allocatedBase !== item.options.base) {
        const anchor = Math.max(item.options.base, item.owner?.value ?? item.options.base);
        const peers = all.filter(peer => peer !== item && peer.owner === item.owner && peer.priority === item.priority && peer.order < item.order);
        const next = item.options.kind === 'popup' ? Math.max(anchor + overlayPolicy.popup.baselineOffset, this.max(peers, anchor) + overlayPolicy.popup.step) : this.max(peers, anchor) + (item.options.kind === 'scope' ? overlayPolicy.scope.step : overlayPolicy.feedback.step);
        if (item.options.kind !== 'popup') this.shift(item, next - (item.value ?? next), all);
        item.value = next;
      }
      item.allocatedBase = item.options.base;
      item.allocatedCustom = item.options.zIndex;
    }
    const normal = all.filter(item => !item.priority);
    const feedback = all.filter(item => item.priority);
    const walk = (owner: OverlaySession | undefined, lane: OverlaySession[], floor: number) => {
      const panels = lane.filter(item => item.owner === owner && item.options.kind === 'popup').sort((a, b) => a.order - b.order);
      let highest = floor;
      for (const panel of panels) {
        if (panel.options.zIndex === undefined && (panel.value === undefined || panel.value < Math.max(floor, panel.options.base) + overlayPolicy.popup.baselineOffset || panel.value <= highest)) {
          panel.value = Math.max(Math.max(floor, panel.options.base) + overlayPolicy.popup.baselineOffset, highest + overlayPolicy.popup.step);
        }
        highest = Math.max(highest, panel.value ?? highest);
      }
      const scopes = lane.filter(item => item.owner === owner && item.options.kind !== 'popup').sort((a, b) => a.order - b.order);
      for (const scope of scopes) {
        if (scope.options.zIndex === undefined && (scope.value === undefined || scope.value <= highest)) {
          const next = highest + (scope.options.kind === 'scope' ? overlayPolicy.scope.step : overlayPolicy.feedback.step);
          this.shift(scope, next - (scope.value ?? next), lane);
          scope.value = next;
        }
        highest = Math.max(highest, walk(scope, lane, scope.value ?? highest));
      }
      return highest;
    };
    // Separate applications may configure different baselines. Each panel keeps its own floor;
    // opening one with a higher baseline must not move unrelated background panels.
    const base = normal.length ? Math.min(...normal.map(item => item.options.base)) : all.length ? Math.min(...all.map(item => item.options.base)) : overlayPolicy.defaultBase;
    const normalTop = walk(undefined, normal, base);
    // Priority is a separate sequence. Rebase it as a unit when the normal stack changes.
    const roots = feedback.filter(item => !item.owner || !item.owner.priority).sort((a, b) => a.order - b.order);
    let feedbackTop = normalTop;
    for (const root of roots) {
      const next = root.options.zIndex ?? Math.max(root.options.base, feedbackTop) + overlayPolicy.feedback.step;
      this.shift(root, next - (root.value ?? next), feedback);
      root.value = next;
      feedbackTop = Math.max(feedbackTop, walk(root, feedback, Math.max(normalTop, next)));
    }
    const blocking = all.filter(item => item.options.kind === 'scope' && item.allowed && !item.closing)
      .sort((a, b) => (b.value ?? 0) - (a.value ?? 0))[0];
    const changed: OverlaySession[] = [];
    for (const item of all) {
      const interactive = !blocking || item === blocking || item.owner === blocking || item.priority;
      if (item.publish(interactive)) changed.push(item);
    }
    // All values are written before notifying either framework.
    changed.forEach(item => item.notify());
    if (changed.length) this.notifyRegistry();
  }
}
