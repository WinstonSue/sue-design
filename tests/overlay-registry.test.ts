// @vitest-environment jsdom
import { afterEach, describe, expect, it } from 'vitest';
import { OverlaySession, getOverlayRegistry } from '../packages/design-web-shared/src/overlayRegistry';
import type { OverlayKind } from '../packages/design-web-shared/src/overlayRegistry';
const opened: OverlaySession[] = [];
function open(kind: OverlayKind = 'popup', parent?: OverlaySession, zIndex?: number) {
  const layer = new OverlaySession();
  layer.configure({ kind, open: true, base: 1000, parent, zIndex, document });
  layer.sync(); opened.push(layer); return layer;
}
afterEach(() => { opened.splice(0).forEach(layer => layer.release()); });
describe('scoped overlay allocation', () => {
  it('allocates the complete 1100/1101/1102/2102/2202/2203/3203 sequence', () => {
    const a = open(); const b = open('popup', a); const c = open();
    const modal = open('scope'); const select = open('popup', modal);
    const popover = open('popup', select); const nextModal = open('scope');
    expect([a,b,c,modal,select,popover,nextModal].map(layer => layer.value)).toEqual([1100,1101,1102,2102,2202,2203,3203]);
    const background = open(); expect(background.value).toBe(1103);
    expect(modal.value).toBe(2102); expect(nextModal.value).toBe(3203);
  });
  it('releases only after leaving and resets the empty range', () => {
    const a = open(); a.options.open = false; a.sync();
    const b = open(); expect(b.value).toBe(1101);
    a.release(); expect(b.value).toBe(1101);
    b.release(); expect(open().value).toBe(1100);
  });
  it('moves the entire foreground range only when the background reaches it', () => {
    open(); const modal = open('scope'); const child = open('popup', modal);
    const old = modal.value!; const oldChild = child.value!;
    for (let i=0; i<999; i++) open();
    expect(modal.value).toBe(old);
    open();
    expect(modal.value).toBe(old+1000);
    expect(child.value).toBe(oldChild+1000);
  });
  it('preserves absolute zero and restores automatic allocation when the override clears', () => {
    const a = open('scope', undefined, 0); expect(a.value).toBe(0);
    a.options.zIndex = 5000; a.sync(); expect(a.value).toBe(5000);
    a.options.zIndex = undefined; a.sync(); expect(a.value).toBe(2000);
  });
  it('keeps feedback and its descendants above future ordinary scopes', () => {
    const feedback = open('feedback'); const child = open('popup', feedback);
    const modal = open('scope'); expect(feedback.value! > modal.value!).toBe(true);
    expect(child.value).toBe(feedback.value! + 100);
    const nested = open('popup', child); expect(nested.value).toBe(child.value!+1);
    const another = open('scope'); expect(feedback.value! > another.value!).toBe(true);
    expect(nested.value).toBe(child.value!+1);
  });
  it('does not release a reopened generation or orphan descendants', () => {
    const modal = open('scope'); const child = open('popup', modal); const generation = modal.generation;
    modal.options.open = false; modal.sync(); modal.options.open = true; modal.sync();
    modal.release(generation); expect(modal.active).toBe(true);
    modal.release(); expect(child.active).toBe(false); expect(child.allowed).toBe(true);
  });
  it('shares a registry per document and isolates another document', () => {
    expect(getOverlayRegistry(document)).toBe(getOverlayRegistry(document));
    expect(getOverlayRegistry(document.implementation.createHTMLDocument())).not.toBe(getOverlayRegistry(document));
  });
  it('cascades collisions to later scopes without changing explicit descendants', () => {
    open();
    const first = open('scope');
    const child = open('popup', first);
    const fixed = open('popup', first, 2300);
    const second = open('scope');
    for (let i = 0; i < 1000; i++) open();
    expect([first.value, child.value, fixed.value, second.value]).toEqual([3100, 3200, 2300, 3300]);
  });
  it('reassigns a shared host and its children when ownership switches lanes', () => {
    const feedback = open('feedback');
    const host = open();
    const nested = open('popup', host);
    host.options.parent = feedback;
    host.sync();
    expect(host.priority && nested.priority).toBe(true);
    expect(host.value).toBe(feedback.value! + 100);
    expect(nested.value).toBe(host.value! + 1);
    host.options.parent = undefined;
    host.closing = true;
    host.sync();
    expect(host.priority || nested.priority).toBe(false);
    expect([host.value, nested.value]).toEqual([1100, 1101]);
  });
  it('updates the baseline without remounting or duplicating existing panel values', () => {
    const first = open();
    const second = open();
    first.options.base = 2000;
    second.options.base = 2000;
    first.sync();
    expect([first.value, second.value]).toEqual([2100, 2101]);
    first.release(); second.release();
    const feedback = open('feedback');
    feedback.options.base = 0;
    feedback.sync();
    expect(feedback.value).toBe(1);
  });
  it('ignores non-numeric CSS zIndex values without poisoning the sequence', () => {
    const first = new OverlaySession();
    first.configure({ kind: 'popup', open: true, base: 1000, document, zIndex: 'auto' as unknown as number });
    first.sync(); opened.push(first);
    expect(first.value).toBe(1100);
    expect(open().value).toBe(1101);
  });
  it('respects the existing focus restoration opt-out', () => {
    const trigger = document.createElement('button');
    const panel = document.createElement('div');
    const content = document.createElement('button');
    panel.append(content); document.body.append(trigger, panel);
    try {
      for (const restore of [true, false]) {
        trigger.focus();
        const scope = open('scope');
        scope.element = panel; scope.options.trap = true; scope.options.restore = restore;
        content.focus(); scope.release();
        expect(document.activeElement).toBe(restore ? trigger : content);
      }
    } finally { trigger.remove(); panel.remove(); }
  });
  it('keeps existing panels stable when another app uses a higher baseline', () => {
    const first = open();
    const modal = open('scope');
    const second = new OverlaySession();
    second.configure({open:true,kind:'popup',base:5000,document}); second.sync(); opened.push(second);
    expect(first.value).toBe(1100);
    expect(second.value).toBe(5100);
    expect(modal.value).toBe(6100);
  });
  it('does not let a background Modal trap a newer scope that opts out', () => {
    const oldPanel = document.createElement('div'); const oldButton = document.createElement('button'); oldPanel.append(oldButton);
    const newPanel = document.createElement('div'); const newButton = document.createElement('button'); newPanel.append(newButton);
    document.body.append(oldPanel, newPanel);
    try {
      const modal = open('scope'); modal.element = oldPanel; modal.options.trap = true;
      oldButton.focus();
      const tour = open('scope'); tour.element = newPanel; tour.options.trap = false;
      newButton.focus();
      expect(document.activeElement).toBe(newButton);
    } finally { oldPanel.remove(); newPanel.remove(); }
  });
});
