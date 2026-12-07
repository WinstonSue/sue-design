/// <reference types="vite/client" />
import { createApp, defineComponent, h, reactive } from 'vue';
const builtModule = '../../dist/index.js';
const { ConfigProvider, Modal, Select, Popover, Dropdown, Mentions, Tabs, Menu, Image, Spin, Tour, Tooltip, notification } = await import(/* @vite-ignore */ builtModule) as typeof import('../../src');
import '@w-sue/design-spec/reset.css';
createApp(defineComponent(() => {
  const state = reactive<Record<string, boolean>>({});
  const [api, Holder] = notification.useNotification();
  const show = (key: string) => { state[key] = true; };
  const hide = (key: string) => { state[key] = false; };
  const options = [{ value: 'Option A' }, { value: 'Option B' }];
  (window as any).overlayActions = { show, hide, reset: () => { Object.keys(state).forEach(hide); api.destroy(); },
    notifyUnique: () => api.open({ title: 'Unique feedback', description: h(Tooltip, { title: () => h(Dropdown, { trigger: ['click'], menu: { items: [{ key: 'feedback', label: 'Feedback choice' }] }, rootClass: 'unique-dropdown' }, () => h('button', { id: 'unique-dropdown-trigger' }, 'unique dropdown')), trigger: 'click', rootClass: 'unique-feedback' }, () => h('button', { id: 'unique-feedback-trigger' }, 'unique tooltip')), duration: 0 }),
    notify: () => api.open({ title: 'Feedback', description: h('div', [h('button', { id: 'feedback-button' }, 'feedback action'), h(Select, { id: 'feedback-trigger', options, classes: { popup: { root: 'feedback-popup' } } })]), duration: 0 }),
  };
  const button = (id: string, text: string, key: string) => h('button', { id, onClick: () => show(key) }, text);
  return () => h(ConfigProvider, { tooltip: { unique: true } }, () => [h(Holder), h('main', { style: { padding: '24px' } }, [
    h(Tooltip, { title: 'Page unique tooltip', trigger: 'click', rootClass: 'unique-page' }, () => h('button', { id: 'unique-page-trigger' }, 'page unique tooltip')),
    button('open-select','Open Select','select'), button('open-popover','Open Popover','popover'), button('open-third','Open third','third'), button('open-modal','Open Modal','modal'),
    h(Select, { id: 'page-select', open: !!state.select, onOpenChange: (open: boolean) => open ? show('select') : undefined, options, style: { width: '180px' }, classes: { popup: { root: 'page-select-popup' } } }),
    h(Popover, { open: !!state.popover, content: 'Page popover', rootClass: 'page-popover' }, () => h('button', 'popover target')),
    h(Dropdown, { open: !!state.third, menu: { items: [{ key: 'one', label: 'Third item' }] }, rootClass: 'third-popup' }, () => h('button', 'dropdown target')),
    h(Select, { open: !!state.late, options, classes: { popup: { root: 'late-popup' } } }),
    h(Modal, { open: !!state.modal, title: 'First Modal', onCancel: () => hide('modal'), footer: null }, () => [
      button('open-inner','Open inner Select','inner'), button('open-inner-pop','Open inner Popover','innerPop'), button('open-next','Open next Modal','next'), button('open-late','Open background Select','late'),
      h(Select, { id: 'inner-select', open: !!state.inner, onOpenChange: (open: boolean) => open ? show('inner') : hide('inner'), options, style: { width: '200px' }, classes: { popup: { root: 'inner-popup' } } }),
      h(Popover, { open: !!state.innerPop, content: 'Inner popover', rootClass: 'inner-popover' }, () => h('button', 'inner target')),
    ]),
    h(Modal, { open: !!state.next, title: 'Second Modal', onCancel: () => hide('next'), footer: null }, () => h('button', { id: 'second-button' }, 'second action')),
    h(Mentions, { id: 'mentions', options: [{ value: 'alice', label: 'Alice' }], style: { width: '220px' } }),
    h(Menu, { mode: 'vertical', items: [{ key: 'sub', label: 'Submenu', children: [{ key: 'item', label: 'Menu choice' }] }], style: { width: '160px' } }),
    h(Tabs, { style: { width: '220px' }, items: Array.from({ length: 12 }, (_, index) => ({ key: String(index), label: `Long tab ${index}`, children: `Content ${index}` })) }),
    h(Image, { width: 50, src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='50' height='50'%3E%3Crect width='50' height='50' fill='blue'/%3E%3C/svg%3E", preview: { open: !!state.image, onOpenChange: (open: boolean) => open ? show('image') : hide('image') } }),
    h(Spin, { fullscreen: true, spinning: !!state.spin }), h(Tour, { open: !!state.tour, onClose: () => hide('tour'), steps: [{ title: 'Tour title', description: 'Tour content' }] }),
  ])]);
})).mount('#root');
