import * as React from 'react';
import { createRoot } from 'react-dom/client';
const builtModule = '../../dist/index.js';
const { ConfigProvider, Modal, Select, Popover, Dropdown, Mentions, Tabs, Menu, Image, Spin, Tour, Tooltip, notification } = await import(/* @vite-ignore */ builtModule) as typeof import('../../components');
import '@w-sue/design-spec/reset.css';
function Page() {
  const [state, setState] = React.useState<Record<string, boolean>>({});
  const [api, holder] = notification.useNotification();
  const show = (key: string) => setState(previous => ({ ...previous, [key]: true }));
  const hide = (key: string) => setState(previous => ({ ...previous, [key]: false }));
  React.useEffect(() => { (window as any).overlayActions = { show, hide, reset: () => { setState({}); api.destroy(); },
    notifyUnique: () => api.open({ title: 'Unique feedback', description: <Tooltip title={<Dropdown trigger={['click']} menu={{items:[{key:'feedback',label:'Feedback choice'}]}} rootClassName="unique-dropdown"><button id="unique-dropdown-trigger">unique dropdown</button></Dropdown>} trigger="click" rootClassName="unique-feedback"><button id="unique-feedback-trigger">unique tooltip</button></Tooltip>, duration: 0 }),
    notify: () => api.open({ title: 'Feedback', description: <div><button id="feedback-button">feedback action</button><Select id="feedback-trigger" open={state.feedbackSelect} onOpenChange={open => open ? show('feedbackSelect') : hide('feedbackSelect')} options={[{ value: 'feedback option' }]} classNames={{ popup: { root: 'feedback-popup' } }} /></div>, duration: 0 }),
  }; });
  const options = [{ value: 'Option A' }, { value: 'Option B' }];
  return <ConfigProvider tooltip={{unique:true}}>{holder}<main style={{ padding: 24 }}>
    <Tooltip title="Page unique tooltip" trigger="click" rootClassName="unique-page"><button id="unique-page-trigger">page unique tooltip</button></Tooltip>
    <button id="open-select" onClick={() => show('select')}>Open Select</button>
    <button id="open-popover" onClick={() => show('popover')}>Open Popover</button>
    <button id="open-third" onClick={() => show('third')}>Open third</button>
    <button id="open-modal" onClick={() => show('modal')}>Open Modal</button>
    <Select id="page-select" open={!!state.select} onOpenChange={open => open ? show('select') : undefined} options={options} style={{ width: 180 }} classNames={{ popup: { root: 'page-select-popup' } }} />
    <Popover open={!!state.popover} content="Page popover" rootClassName="page-popover"><button>popover target</button></Popover>
    <Dropdown open={!!state.third} menu={{ items: [{ key: 'one', label: 'Third item' }] }} rootClassName="third-popup"><button>dropdown target</button></Dropdown>
    <Select open={!!state.late} options={options} classNames={{ popup: { root: 'late-popup' } }} />
    <Modal open={!!state.modal} title="First Modal" onCancel={() => hide('modal')} footer={null} rootClassName="first-modal">
      <button id="open-inner" onClick={() => show('inner')}>Open inner Select</button>
      <button id="open-inner-pop" onClick={() => show('innerPop')}>Open inner Popover</button>
      <button id="open-next" onClick={() => show('next')}>Open next Modal</button>
      <button id="open-late" onClick={() => show('late')}>Open background Select</button>
      <Select id="inner-select" open={!!state.inner} onOpenChange={open => open ? show('inner') : hide('inner')} options={options} style={{ width: 200 }} classNames={{ popup: { root: 'inner-popup' } }} />
      <Popover open={!!state.innerPop} content="Inner popover" rootClassName="inner-popover"><button>inner target</button></Popover>
    </Modal>
    <Modal open={!!state.next} title="Second Modal" onCancel={() => hide('next')} footer={null} rootClassName="second-modal"><button id="second-button">second action</button></Modal>
    <Mentions id="mentions" options={[{ value: 'alice', label: 'Alice' }]} style={{ width: 220 }} />
    <Menu mode="vertical" items={[{ key: 'sub', label: 'Submenu', children: [{ key: 'item', label: 'Menu choice' }] }]} style={{ width: 160 }} />
    <Tabs style={{ width: 220 }} items={Array.from({ length: 12 }, (_, index) => ({ key: String(index), label: `Long tab ${index}`, children: `Content ${index}` }))} />
    <Image width={50} src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50'%3E%3Crect width='50' height='50' fill='blue'/%3E%3C/svg%3E" preview={{ open: !!state.image, onOpenChange: open => open ? show('image') : hide('image') }} />
    <Spin fullscreen spinning={!!state.spin} />
    <Tour open={!!state.tour} onClose={() => hide('tour')} steps={[{ title: 'Tour title', description: 'Tour content' }]} />
  </main></ConfigProvider>;
}
createRoot(document.getElementById('root')!).render(<Page />);
