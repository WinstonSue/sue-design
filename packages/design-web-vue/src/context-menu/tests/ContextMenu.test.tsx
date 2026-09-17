import type { ContextMenuProps } from '..'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import ContextMenu from '..'
import { mount, waitFakeTimer } from '/@tests/utils'

const menu: ContextMenuProps['menu'] = {
  items: [
    { key: '1', label: 'Item 1' },
    { key: '2', label: 'Item 2' },
  ],
}

async function flushDropdownTimer() {
  await waitFakeTimer(150, 10)
}

function isDropdownOpen() {
  const el = document.querySelector<HTMLElement>('.sue-dropdown')
  if (!el)
    return false
  if (el.classList.contains('sue-dropdown-hidden'))
    return false
  return getComputedStyle(el).display !== 'none'
}

describe('ContextMenu', () => {
  let originOffsetParentDescriptor: PropertyDescriptor | undefined

  beforeAll(() => {
    originOffsetParentDescriptor = Object.getOwnPropertyDescriptor(HTMLElement.prototype, 'offsetParent')
    Object.defineProperty(HTMLElement.prototype, 'offsetParent', {
      configurable: true,
      get: () => document.body,
    })
  })

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.clearAllTimers()
    vi.useRealTimers()
    document.body.innerHTML = ''
  })

  afterAll(() => {
    if (originOffsetParentDescriptor) {
      Object.defineProperty(HTMLElement.prototype, 'offsetParent', originOffsetParentDescriptor)
    }
  })

  it('opens on contextmenu', async () => {
    const onOpenChange = vi.fn()
    const wrapper = mount(ContextMenu, {
      attachTo: document.body,
      props: {
        menu,
        mouseEnterDelay: 0,
        mouseLeaveDelay: 0,
        onOpenChange,
      },
      slots: { default: () => h('span', { id: 'ctx-trigger' }, 'trigger') },
    })
    await flushDropdownTimer()

    await wrapper.find('#ctx-trigger').trigger('contextmenu')
    await flushDropdownTimer()

    expect(onOpenChange).toHaveBeenCalledWith(true, { source: 'trigger' })
  })

  it('does not open on hover or click', async () => {
    const onOpenChange = vi.fn()
    const wrapper = mount(ContextMenu, {
      attachTo: document.body,
      props: {
        menu,
        mouseEnterDelay: 0,
        mouseLeaveDelay: 0,
        onOpenChange,
      },
      slots: { default: () => h('span', { id: 'ctx-trigger' }, 'trigger') },
    })
    await flushDropdownTimer()

    const triggerEl = wrapper.find('#ctx-trigger')
    await triggerEl.trigger('mouseenter')
    await triggerEl.trigger('pointerenter')
    await triggerEl.trigger('click')
    await flushDropdownTimer()

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(isDropdownOpen()).toBe(false)
  })

  it('does not open when disabled', async () => {
    const onOpenChange = vi.fn()
    const wrapper = mount(ContextMenu, {
      attachTo: document.body,
      props: {
        menu,
        disabled: true,
        mouseEnterDelay: 0,
        mouseLeaveDelay: 0,
        onOpenChange,
      },
      slots: { default: () => h('span', { id: 'ctx-trigger' }, 'trigger') },
    })
    await flushDropdownTimer()

    await wrapper.find('#ctx-trigger').trigger('contextmenu')
    await flushDropdownTimer()

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(isDropdownOpen()).toBe(false)
  })

  it('fires menu onClick and closes after item click', async () => {
    const onClick = vi.fn()
    const onOpenChange = vi.fn()

    mount(ContextMenu, {
      attachTo: document.body,
      props: {
        menu: { ...menu, onClick },
        open: true,
        mouseEnterDelay: 0,
        mouseLeaveDelay: 0,
        onOpenChange,
      },
      slots: { default: () => h('span', 'trigger') },
    })
    await flushDropdownTimer()

    const menuItem = document.querySelector<HTMLElement>('.sue-dropdown-menu-item')
    menuItem?.click()
    await flushDropdownTimer()

    expect(onClick).toHaveBeenCalled()
    expect(onOpenChange).toHaveBeenCalledWith(false, { source: 'menu' })
  })
})
