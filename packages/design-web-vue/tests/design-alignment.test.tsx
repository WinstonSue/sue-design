import { afterEach, describe, expect, it, vi } from 'vitest'
import { createSSRApp, defineComponent, h, nextTick, ref } from 'vue'
import { renderToString } from 'vue/server-renderer'
import Drawer from '../src/drawer'
import Modal from '../src/modal'
import Spin from '../src/spin'
import Table from '../src/table'
import { mount } from '/@tests/utils'

describe('Vue behavior alignment', () => {
  const cleanups: (() => void)[] = []
  afterEach(() => { while (cleanups.length) cleanups.pop()?.() })

  it('uses explicit accessible naming and description on the actual dialog', async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const modal = mount(Modal, {
      attachTo: host,
      props: { open: true, title: 'Fallback', 'aria-label': 'Custom', 'aria-describedby': 'hint' },
    })
    cleanups.push(() => { modal.unmount(); host.remove() })
    await nextTick()
    const dialog = document.body.querySelector('[role="dialog"]')!
    expect(dialog.getAttribute('aria-label')).toBe('Custom')
    expect(dialog.getAttribute('aria-describedby')).toBe('hint')
    expect(dialog.hasAttribute('aria-labelledby')).toBe(false)
    await modal.setProps({ 'aria-labelledby': 'heading' })
    expect(dialog.getAttribute('aria-labelledby')).toBe('heading')
    expect(dialog.hasAttribute('aria-label')).toBe(false)
  })

  it('reacts to a disabled Drawer close button', async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const onClose = vi.fn()
    const drawer = mount(Drawer, { attachTo: host, props: { open: true, closable: { disabled: true }, onClose } })
    cleanups.push(() => { drawer.unmount(); host.remove() })
    await nextTick()
    const button = document.body.querySelector<HTMLButtonElement>('.sue-drawer-close')!
    expect(button.disabled).toBe(true)
    button.click()
    expect(onClose).not.toHaveBeenCalled()
    await drawer.setProps({ closable: { disabled: false } })
    expect(button.disabled).toBe(false)
    button.click()
    expect(onClose).toHaveBeenCalledTimes(1)
  })

  it('leaves table layout and events unchanged after clicking a resize handle', async () => {
    const onResizeColumnEnd = vi.fn()
    const table = mount(Table, {
      props: {
        columns: [{ key: 'name', dataIndex: 'name', title: 'Name', width: 120 }],
        dataSource: [{ key: 1, name: 'Example' }],
        resizableColumns: true, pagination: false, onResizeColumnEnd,
      },
    })
    cleanups.push(() => table.unmount())
    await nextTick()
    const style = table.get('table').attributes('style')
    await table.get('[role="separator"]').trigger('pointerdown', { button: 0 })
    document.dispatchEvent(new MouseEvent('pointerup'))
    await nextTick()
    expect(table.get('table').attributes('style')).toBe(style)
    expect(onResizeColumnEnd).not.toHaveBeenCalled()
  })

  it('renders the slot inline in SSR before the fullscreen target is available', async () => {
    const app = createSSRApp(() => h(Spin, { fullscreen: true }, () => 'Server rendering'))
    expect(await renderToString(app)).toContain('Server rendering')
  })

  it('moves one fullscreen Spin subtree through custom and inline containers', async () => {
    const host = document.body.appendChild(document.createElement('div'))
    const target = document.body.appendChild(document.createElement('div'))
    let instances = 0
    const Child = defineComponent(() => {
      instances++
      const count = ref(0)
      return () => h('button', { onClick: () => count.value++ }, count.value)
    })
    const spin = mount(Spin, {
      attachTo: host, props: { getContainer: () => target, zIndex: 0 },
      slots: { default: () => h(Child) },
    })
    cleanups.push(() => { spin.unmount(); host.remove(); target.remove() })
    host.querySelector('button')!.click()
    await spin.setProps({ fullscreen: true })
    expect(target.querySelector('button')?.textContent).toBe('1')
    expect(target.querySelector<HTMLElement>('.sue-spin-fullscreen')?.style.zIndex).toBe('0')
    await spin.setProps({ getContainer: false })
    expect(host.querySelector('button')?.textContent).toBe('1')
    await spin.setProps({ fullscreen: false })
    expect(instances).toBe(1)
  })
})
