import { flushPromises, mount } from '/@tests/utils'
import { describe, expect, it, vi } from 'vitest'
import { ButtonGroup } from '..'

describe('ButtonGroup.Confirm', () => {
  it('renders default confirm and cancel text', () => {
    const wrapper = mount(() => (
      <ButtonGroup.Confirm />
    ))
    const normalizedText = wrapper.text().replace(/\s/g, '')

    expect(normalizedText).toContain('取消')
    expect(normalizedText).toContain('确定')
  })

  it('renders as separated buttons with 8px gap', () => {
    const wrapper = mount(() => (
      <ButtonGroup.Confirm />
    ))

    const space = wrapper.find('.sue-space')
    expect(space.exists()).toBe(true)
    expect(wrapper.find('.sue-space-compact').exists()).toBe(false)
    expect(space.attributes('style')).toContain('column-gap: 8px')
    expect(wrapper.findAll('.sue-btn')).toHaveLength(2)
  })

  it('passes size to both buttons', () => {
    const wrapper = mount(() => (
      <ButtonGroup.Confirm size="small" />
    ))

    const buttons = wrapper.findAll('.sue-btn')
    expect(buttons).toHaveLength(2)
    expect(buttons[0]!.classes()).toContain('sue-btn-sm')
    expect(buttons[1]!.classes()).toContain('sue-btn-sm')
  })

  it('does not pass a Button size when size is default', () => {
    const wrapper = mount(() => (
      <ButtonGroup.Confirm size="default" />
    ))

    const buttons = wrapper.findAll('.sue-btn')
    expect(buttons[0]!.classes()).not.toContain('sue-btn-sm')
    expect(buttons[0]!.classes()).not.toContain('sue-btn-lg')
    expect(buttons[1]!.classes()).not.toContain('sue-btn-sm')
    expect(buttons[1]!.classes()).not.toContain('sue-btn-lg')
  })

  it('lets per-button props override inherited size and default confirm type', () => {
    const wrapper = mount(() => (
      <ButtonGroup.Confirm
        size="small"
        cancelProps={{ danger: true, size: 'large' }}
        confirmProps={{ type: 'default', size: 'large', danger: true }}
      />
    ))

    const buttons = wrapper.findAll('.sue-btn')
    expect(buttons[0]!.classes()).toContain('sue-btn-lg')
    expect(buttons[0]!.classes()).toContain('sue-btn-dangerous')
    expect(buttons[1]!.classes()).toContain('sue-btn-lg')
    expect(buttons[1]!.classes()).toContain('sue-btn-dangerous')
    expect(buttons[1]!.classes()).toContain('sue-btn-variant-outlined')
  })

  it('calls cancel handler', async () => {
    const onCancel = vi.fn()
    const wrapper = mount(() => (
      <ButtonGroup.Confirm onCancel={onCancel} />
    ))

    await wrapper.findAll('.sue-btn')[0]!.trigger('click')
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('keeps confirm button loading while onConfirm promise is pending', async () => {
    let resolve!: () => void
    const onConfirm = vi.fn(() => new Promise<void>((_resolve) => {
      resolve = _resolve
    }))
    const wrapper = mount(() => (
      <ButtonGroup.Confirm onConfirm={onConfirm} />
    ))

    const confirmButton = wrapper.findAll('.sue-btn')[1]!
    await confirmButton.trigger('click')
    expect(onConfirm).toHaveBeenCalledTimes(1)
    expect(confirmButton.classes()).toContain('sue-btn-loading')

    resolve()
    await flushPromises()
    expect(wrapper.findAll('.sue-btn')[1]!.classes()).not.toContain('sue-btn-loading')
  })

  it('disables and ignores cancel while confirm promise is pending', async () => {
    let resolve!: () => void
    const onConfirm = vi.fn(() => new Promise<void>((_resolve) => {
      resolve = _resolve
    }))
    const onCancel = vi.fn()
    const wrapper = mount(() => (
      <ButtonGroup.Confirm
        onConfirm={onConfirm}
        onCancel={onCancel}
      />
    ))

    await wrapper.findAll('.sue-btn')[1]!.trigger('click')
    expect(wrapper.findAll('.sue-btn')[0]!.attributes('disabled')).toBeDefined()

    await wrapper.findAll('.sue-btn')[0]!.trigger('click')
    expect(onCancel).not.toHaveBeenCalled()

    resolve()
    await flushPromises()
    expect(wrapper.findAll('.sue-btn')[0]!.attributes('disabled')).toBeUndefined()

    await wrapper.findAll('.sue-btn')[0]!.trigger('click')
    expect(onCancel).toHaveBeenCalledTimes(1)
  })
})
