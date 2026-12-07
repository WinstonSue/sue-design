import { afterEach, beforeEach, describe, expect, it as vitestIt, vi } from 'vitest'
import { createSSRApp, defineComponent, nextTick, onMounted, shallowRef } from 'vue'
import { renderToString } from 'vue/server-renderer'
import { config } from '@vue/test-utils'
import { mount as vueMount, waitFakeTimer } from '/@tests/utils'
import Select from '../../select'
import Modal from '../../modal'
import Dialog from '../../modal/core/Dialog'
import Popover from '../../popover'
import Drawer from '../../drawer'
import Tour from '../../tour'
import ConfigProvider from '../../config-provider'
import Tooltip from '../../tooltip'
import Dropdown from '../../dropdown'
import notification from '../../notification'
import Spin from '../../spin'
import { getOverlayRegistry } from '../overlayLayer'
const wrappers = new Set<ReturnType<typeof vueMount>>()
const mount: typeof vueMount = (...args) => {
  const view = vueMount(...args)
  wrappers.add(view)
  const unmount = view.unmount.bind(view)
  view.unmount = () => { if (wrappers.delete(view)) unmount() }
  return view
}
function it(name: string, run: () => Promise<void>) {
  vitestIt(name, async () => { try { await run() } finally { for (const view of wrappers) view.unmount() } })
}
const flush = () => waitFakeTimer(100, 10)
const z = (selector: string) => Number(document.querySelector<HTMLElement>(selector)?.style.zIndex)
describe('document overlay layers', () => {
  beforeEach(() => { vi.useFakeTimers(); config.global.stubs.transition = false })
  afterEach(() => { config.global.stubs.transition = true; vi.useRealTimers() })
  it('allocates 1100/1101/1102/2102/2202/2203/3203 in actual components', async () => {
    const a=shallowRef(false), b=shallowRef(false), c=shallowRef(false), modal=shallowRef(false), d=shallowRef(false), e=shallowRef(false), next=shallowRef(false)
    const view=mount(defineComponent(() => () => <>
      <Select open={a.value} classes={{ popup: { root: 'first-popup' } }} options={[{ value: 'a' }]} />
      <Popover open={b.value} content="popover" rootClass="page-pop"><button>target</button></Popover>
      <Select open={c.value} classes={{ popup: { root: 'third-popup' } }} options={[{ value: 'b' }]} />
      <Modal open={modal.value}><Select open={d.value} classes={{ popup: { root: 'inner-popup' } }} options={[{ value: 'c' }]} /><Popover open={e.value} content="inner" rootClass="inner-pop"><button>inside</button></Popover></Modal>
      <Drawer open={next.value} rootClass="next-drawer">next</Drawer>
    </>), { attachTo: document.body })
    for (const [state,selector,expected] of [[a,'.first-popup',1100],[b,'.page-pop.sue-popover',1101],[c,'.third-popup',1102],[modal,'.sue-modal-wrap',2102],[d,'.inner-popup',2202],[e,'.inner-pop.sue-popover',2203],[next,'.sue-drawer',3203]] as const) {
      state.value=true; await flush(); expect(z(selector)).toBe(expected)
    }
    view.unmount(); expect(getOverlayRegistry(document).entries.size).toBe(0)
  })
  it('keeps a late page popup below the Modal without moving the Modal', async () => {
    const late=shallowRef(false)
    const view=mount(defineComponent(() => () => <><Modal open>modal</Modal><Select open={late.value} options={[{ value: 'a' }]} /></>), { attachTo: document.body })
    await flush(); expect(z('.sue-modal-wrap')).toBe(2000)
    late.value=true; await flush(); expect(z('.sue-select-dropdown')).toBe(1100); expect(z('.sue-modal-wrap')).toBe(2000)
    view.unmount()
  })
  it('preserves absolute zero and reacts when the override clears', async () => {
    const value=shallowRef<number|undefined>(0)
    const view=mount(defineComponent(() => () => <Modal open zIndex={value.value}>zero</Modal>), { attachTo: document.body })
    await flush(); expect(z('.sue-modal-wrap')).toBe(0)
    value.value=5000; await flush(); expect(z('.sue-modal-wrap')).toBe(5000)
    value.value=undefined; await flush(); expect(z('.sue-modal-wrap')).toBe(2000)
    view.unmount()
  })
  it('shares Tour mask and popup and ignores obsolete releases', async () => {
    const view=mount(Tour,{attachTo:document.body,props:{open:true,steps:[{title:'one'}]}})
    await flush(); expect(z('.sue-tour-mask')).toBe(2000); expect(z('.sue-tour')).toBe(2000); expect(getOverlayRegistry(document).entries.size).toBe(1)
    view.unmount()
  })
  it('keeps Notification → unique Tooltip → Dropdown in the priority range', async () => {
    const modal = shallowRef(false)
    const view = mount(defineComponent(() => {
      const [api, Holder] = notification.useNotification()
      return () => <ConfigProvider tooltip={{ unique: true }}><Holder />
        <button class="notify" onClick={() => api.open({ title: 'notice', duration: 0, description: <Tooltip trigger="click" rootClass="priority-tooltip" title={() => <Dropdown trigger={['click']} rootClass="priority-dropdown" menu={{ items: [{ key: 'one', label: 'choice' }] }}><button class="nested-trigger">dropdown</button></Dropdown>}><button class="notice-trigger">tooltip</button></Tooltip> })}>notify</button>
        <Tooltip trigger="click" title="page" rootClass="page-unique"><button class="page-trigger">page</button></Tooltip>
        <Modal open={modal.value}>modal</Modal>
      </ConfigProvider>
    }), { attachTo: document.body })
    await view.find('.notify').trigger('click'); await flush()
    ;(document.querySelector('.notice-trigger') as HTMLElement).click(); await flush()
    ;(document.querySelector('.nested-trigger') as HTMLElement).click(); await flush()
    modal.value = true; await flush()
    expect(z('.sue-notification')).toBeGreaterThan(z('.sue-modal-wrap'))
    expect(z('.priority-tooltip.sue-tooltip')).toBeGreaterThan(z('.sue-notification'))
    expect(z('.priority-dropdown.sue-dropdown')).toBeGreaterThan(z('.priority-tooltip.sue-tooltip'))
    ;(document.querySelector('.page-trigger') as HTMLElement).click(); await flush()
    expect(z('.page-unique.sue-tooltip')).toBeLessThan(z('.sue-modal-wrap'))
    const tooltip = [...getOverlayRegistry(document).entries.values()].find(layer => layer.element?.classList.contains('page-unique'))
    expect(tooltip?.priority).toBe(false)
    ;(document.querySelector('.notice-trigger') as HTMLElement).click(); await flush()
    expect(z('.priority-tooltip.sue-tooltip')).toBeGreaterThan(z('.sue-notification'))
    view.unmount()
  })
  it('hydrates and opens simultaneous parent and child without a server allocation', async () => {
    const Demo = defineComponent(() => {
      const open = shallowRef(false)
      onMounted(() => { open.value = true })
      return () => <Modal open={open.value}><Select open={open.value} options={[{value:'a'}]} /></Modal>
    })
    const element = document.createElement('div')
    element.innerHTML = await renderToString(createSSRApp(Demo))
    expect(getOverlayRegistry(document).entries.size).toBe(0)
    document.body.append(element)
    const app = createSSRApp(Demo)
    try {
      app.mount(element); await flush()
      expect(z('.sue-modal-wrap')).toBe(2000)
      expect(z('.sue-select-dropdown')).toBe(2100)
    } finally { app.unmount(); element.remove() }
  })
  it('hydrates an initially open fullscreen Spin without a server Teleport', async () => {
    const Demo = defineComponent(() => () => <Spin fullscreen spinning />)
    const element = document.createElement('div')
    element.innerHTML = await renderToString(createSSRApp(Demo))
    expect(getOverlayRegistry(document).entries.size).toBe(0)
    document.body.append(element)
    const app = createSSRApp(Demo)
    try {
      app.mount(element); await flush()
      expect(z('.sue-spin-fullscreen')).toBe(2000)
    } finally { app.unmount(); element.remove() }
  })
  it('ignores an old Modal leave callback after reopening and closing again', async () => {
    const open = shallowRef(true)
    const view = mount(defineComponent(() => () => <Modal open={open.value}>content</Modal>), {attachTo:document.body})
    await flush()
    open.value = false; await nextTick()
    const afterClose = () => view.findAllComponents(Dialog).map(component => component.props('afterClose')).find(callback => typeof callback === 'function') as () => void
    const oldAfterClose = afterClose()
    open.value = true; await nextTick()
    const scope = [...getOverlayRegistry(document).entries.values()].find(layer => layer.options.kind === 'scope')!
    open.value = false; await nextTick()
    oldAfterClose()
    expect(scope.active).toBe(true)
    ;afterClose()()
    expect(scope.active).toBe(false)
    view.unmount()
  })
})
