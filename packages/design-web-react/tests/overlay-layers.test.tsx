import * as React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ConfigProvider, Select, Modal, Popover, Drawer, Tooltip, Tabs, Dropdown, Spin, Menu } from '../components';
import notification from '../components/notification';
import { renderToString } from 'react-dom/server';
import { hydrateRoot } from 'react-dom/client';
import { getOverlayRegistry } from '../components/_util/overlayLayer';
const z = (selector: string) => Number(document.querySelector<HTMLElement>(selector)?.style.zIndex);
describe('document overlay layers', () => {
  it('keeps page popups below scopes and uses +1 within each range', async () => {
    const Demo = () => {
      const [first, setFirst] = React.useState(false);
      const [popover, setPopover] = React.useState(false);
      const [third, setThird] = React.useState(false);
      const [modal, setModal] = React.useState(false);
      const [inner, setInner] = React.useState(false);
      const [innerPop, setInnerPop] = React.useState(false);
      const [next, setNext] = React.useState(false);
      return <><button onClick={() => setFirst(true)}>select</button><button onClick={() => setPopover(true)}>popover</button><button onClick={() => setThird(true)}>third</button><button onClick={() => setModal(true)}>modal</button><button onClick={() => setInner(true)}>inner</button><button onClick={() => setInnerPop(true)}>inner-pop</button><button onClick={() => setNext(true)}>next</button>
        <Select open={first} classNames={{ popup: { root: 'first-popup' } }} options={[{ value: 'a' }]} />
        <Popover open={popover} content="popover" rootClassName="page-pop"><button>target</button></Popover>
        <Select open={third} classNames={{ popup: { root: 'third-popup' } }} options={[{ value: 'b' }]} />
        <Modal open={modal} rootClassName="first-modal"><Select open={inner} classNames={{ popup: { root: 'inner-popup' } }} options={[{ value: 'c' }]} /><Popover open={innerPop} content="inner" rootClassName="inner-pop"><button>inside</button></Popover></Modal>
        <Drawer open={next} rootClassName="next-drawer">next</Drawer>
      </>;
    };
    const view = render(<Demo />);
    for (const [name, selector, expected] of [['select','.first-popup',1100],['popover','.page-pop.sue-popover',1101],['third','.third-popup',1102],['modal','.first-modal .sue-modal-wrap',2102],['inner','.inner-popup',2202],['inner-pop','.inner-pop.sue-popover',2203],['next','.next-drawer.sue-drawer',3203]] as const) {
      fireEvent.click(view.getByText(name, { selector: 'button' }));
      await waitFor(() => expect(z(selector)).toBe(expected));
    }
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });
  it('supports absolute zero and dynamic removal of an override', async () => {
    const view = render(<Modal open zIndex={0}>zero</Modal>);
    await waitFor(() => expect(z('.sue-modal-wrap')).toBe(0));
    view.rerender(<Modal open zIndex={5000}>zero</Modal>);
    await waitFor(() => expect(z('.sue-modal-wrap')).toBe(5000));
    view.rerender(<Modal open>zero</Modal>);
    await waitFor(() => expect(z('.sue-modal-wrap')).toBe(2000));
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });
  it('keeps notification content popups in the feedback sequence', async () => {
    const Demo = () => {
      const [api, holder] = notification.useNotification();
      const [open, setOpen] = React.useState(false);
      return <>{holder}<button onClick={() => api.open({ title: 'notice', description: <Select open classNames={{ popup: { root: 'feedback-select' } }} options={[{ value: 'a' }]} />, duration: 0 })}>notice</button><button onClick={() => setOpen(true)}>modal</button><Modal open={open}>modal content</Modal></>;
    };
    const view = render(<Demo />);
    fireEvent.click(view.getByText('notice', { selector: 'button' }));
    await waitFor(() => expect(z('.feedback-select')).toBeGreaterThan(z('.sue-notification')));
    fireEvent.click(view.getByText('modal', { selector: 'button' }));
    await waitFor(() => expect(z('.sue-notification')).toBeGreaterThan(z('.sue-modal-wrap')));
    expect(z('.feedback-select')).toBeGreaterThan(z('.sue-notification'));
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });
  it('keeps closed tooltip triggers and normal tab panels outside their popup owner', async () => {
    const view = render(<><Tooltip title={null}><Select open options={[{value:'a'}]} classNames={{popup:{root:'tooltip-trigger-popup'}}} /></Tooltip><Tabs items={[{key:'one',label:'One',children:<Select open options={[{value:'b'}]} classNames={{popup:{root:'tab-panel-popup'}}} />}]} /></>);
    await waitFor(() => expect(z('.tooltip-trigger-popup')).toBe(1100));
    expect(z('.tab-panel-popup')).toBe(1101);
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });
  it('Escape closes one logical layer before its Modal', async () => {
    const cancel = vi.fn();
    const view = render(<Modal open onCancel={cancel}><Select defaultOpen options={[{value:'a'}]} /></Modal>);
    await waitFor(() => expect(z('.sue-select-dropdown')).toBe(2100));
    fireEvent.keyDown(window, {key:'Escape'});
    expect(cancel).not.toHaveBeenCalled();
    fireEvent.animationEnd(document.querySelector('.sue-select-dropdown')!);
    fireEvent.keyDown(window, {key:'Escape'});
    expect(cancel).toHaveBeenCalledTimes(1);
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });

  it('suppresses retained controlled children and reactivates them when their owner reopens', async () => {
    const child = <Select open options={[{value:'a'}]} classNames={{popup:{root:'retained-popup'}}} />;
    const view = render(<Modal open forceRender>{child}</Modal>);
    await waitFor(() => expect(z('.retained-popup')).toBe(2100));
    view.rerender(<Modal open={false} forceRender>{child}</Modal>);
    await waitFor(() => expect(document.querySelector('.sue-select')).not.toHaveClass('sue-select-open'));
    fireEvent.animationEnd(document.querySelector('.sue-modal')!);
    view.rerender(<Modal open forceRender>{child}</Modal>);
    await waitFor(() => expect(document.querySelector('.sue-select')).toHaveClass('sue-select-open'));
    expect(z('.retained-popup')).toBeGreaterThan(z('.sue-modal-wrap'));
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });

  it('keeps Notification → unique Tooltip → Dropdown above later Modals', async () => {
    const Demo = () => {
      const [api, holder] = notification.useNotification();
      const [modal, setModal] = React.useState(false);
      return <ConfigProvider tooltip={{unique:true}}>{holder}
        <button onClick={() => api.open({ title:'notice', duration:0, description:<Tooltip trigger="click" rootClassName="priority-tooltip" title={<Dropdown trigger={['click']} rootClassName="priority-dropdown" menu={{items:[{key:'one',label:'choice'}]}}><button className="nested-trigger">dropdown</button></Dropdown>}><button className="notice-trigger">tooltip</button></Tooltip> })}>notify</button>
        <button onClick={() => setModal(true)}>modal</button><Modal open={modal}>modal</Modal>
        <Tooltip trigger="click" title="page" rootClassName="page-unique"><button>page tooltip</button></Tooltip>
      </ConfigProvider>;
    };
    const view = render(<Demo />);
    fireEvent.click(view.getByText('notify'));
    await waitFor(() => expect(document.querySelector('.notice-trigger')).toBeTruthy());
    fireEvent.click(document.querySelector('.notice-trigger')!);
    await waitFor(() => expect(document.querySelector('.nested-trigger')).toBeTruthy());
    fireEvent.click(document.querySelector('.nested-trigger')!);
    await waitFor(() => expect(document.querySelector('.priority-dropdown.sue-dropdown')).toBeTruthy());
    fireEvent.click(view.getByText('modal', {selector:'button'}));
    await waitFor(() => expect(z('.sue-notification')).toBeGreaterThan(z('.sue-modal-wrap')));
    expect(z('.priority-tooltip.sue-tooltip')).toBeGreaterThan(z('.sue-notification'));
    expect(z('.priority-dropdown.sue-dropdown')).toBeGreaterThan(z('.priority-tooltip.sue-tooltip'));
    fireEvent.animationEnd(document.querySelector('.priority-tooltip.sue-tooltip')!);
    fireEvent.click(view.getByText('page tooltip'));
    await waitFor(() => expect(z('.page-unique.sue-tooltip')).toBeLessThan(z('.sue-modal-wrap')), {timeout: 2500});
    const pageOwners = [...getOverlayRegistry(document).entries.values()].filter(layer => layer.options.open && layer.element?.classList.contains('page-unique'));
    expect(pageOwners).toHaveLength(1);
    expect(pageOwners[0].priority).toBe(false);
    fireEvent.click(document.querySelector('.notice-trigger')!);
    await waitFor(() => expect(z('.priority-tooltip.sue-tooltip')).toBeGreaterThan(z('.sue-notification')), {timeout:2500});
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });
  it('hydrates without allocating during SSR and opens simultaneous parent and child in order', async () => {
    const Demo = () => {
      const [open, setOpen] = React.useState(false);
      React.useEffect(() => setOpen(true), []);
      return <Modal open={open}><Select open={open} options={[{value:'a'}]} /></Modal>;
    };
    const container = document.createElement('div');
    container.innerHTML = renderToString(<Demo />);
    expect(getOverlayRegistry(document).entries.size).toBe(0);
    document.body.append(container);
    const onRecoverableError = vi.fn();
    let root: ReturnType<typeof hydrateRoot>;
    await act(async () => { root = hydrateRoot(container, <Demo />, {onRecoverableError}); });
    await waitFor(() => expect(z('.sue-select-dropdown')).toBe(2100));
    expect(z('.sue-modal-wrap')).toBe(2000);
    expect(onRecoverableError).not.toHaveBeenCalled();
    await act(async () => { root!.unmount(); await Promise.resolve(); });
    container.remove();
  });
  it('hydrates an initially open fullscreen Spin without a server Portal', async () => {
    const container = document.createElement('div');
    container.innerHTML = renderToString(<Spin fullscreen spinning />);
    expect(getOverlayRegistry(document).entries.size).toBe(0);
    document.body.append(container);
    const onRecoverableError = vi.fn();
    let root: ReturnType<typeof hydrateRoot>;
    await act(async () => { root = hydrateRoot(container, <Spin fullscreen spinning />, {onRecoverableError}); });
    await waitFor(() => expect(z('.sue-spin-fullscreen')).toBe(2000));
    expect(onRecoverableError).not.toHaveBeenCalled();
    await act(async () => { root!.unmount(); await Promise.resolve(); });
    container.remove();
  });
  it('keeps a closed SubMenu title outside its own popup owner', async () => {
    const view = render(<Menu mode="vertical" items={[{key:'sub',label:<Select open options={[{value:'a'}]} classNames={{popup:{root:'menu-title-popup'}}} />,children:[{key:'one',label:'choice'}]}]} />);
    await waitFor(() => expect(z('.menu-title-popup')).toBe(1100));
    view.unmount(); await act(async () => { await Promise.resolve(); });
  });

});
