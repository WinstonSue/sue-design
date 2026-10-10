import { nextTick } from 'vue'
import { describe, expect, it } from 'vitest'

import Menu from '..'
import { mount } from '/@tests/utils'

const items = [
  { key: 'a', label: 'Alpha' },
  { key: 'b', label: 'Beta' },
  { key: 'c', label: 'Gamma' },
]

async function flushFocus() {
  await new Promise<void>((resolve) => {
    requestAnimationFrame(() => resolve())
  })
  await nextTick()
}

describe('menu keyboard focus', () => {
  it('moves the active item and focus together for arrow, home, and end', async () => {
    const wrapper = mount(Menu, {
      props: { items, selectedKeys: ['a'] },
      attachTo: document.body,
    })
    const menuItems = () => wrapper.findAll('.sue-menu-item')
    ;(menuItems()[0]!.element as HTMLElement).focus()

    await menuItems()[0]!.trigger('keydown', { keyCode: 40, key: 'ArrowDown' })
    await flushFocus()
    expect(menuItems()[1]!.classes()).toContain('sue-menu-item-active')
    expect(document.activeElement).toBe(menuItems()[1]!.element)

    await menuItems()[1]!.trigger('keydown', { keyCode: 35, key: 'End' })
    await flushFocus()
    expect(menuItems()[2]!.classes()).toContain('sue-menu-item-active')
    expect(document.activeElement).toBe(menuItems()[2]!.element)

    await menuItems()[2]!.trigger('keydown', { keyCode: 36, key: 'Home' })
    await flushFocus()
    expect(menuItems()[0]!.classes()).toContain('sue-menu-item-active')
    expect(document.activeElement).toBe(menuItems()[0]!.element)

    wrapper.unmount()
  })

  it('cancels a stale focus task when another key arrives first', async () => {
    const wrapper = mount(Menu, {
      props: { items },
      attachTo: document.body,
    })
    const menuItems = wrapper.findAll('.sue-menu-item')
    ;(menuItems[0]!.element as HTMLElement).focus()
    await menuItems[0]!.trigger('keydown', { keyCode: 40, key: 'ArrowDown' })
    await menuItems[1]!.trigger('keydown', { keyCode: 40, key: 'ArrowDown' })
    await flushFocus()
    await flushFocus()
    expect(document.activeElement).toBe(menuItems[2]!.element)
    expect(menuItems[1]!.element).not.toBe(document.activeElement)
    wrapper.unmount()
  })
})
