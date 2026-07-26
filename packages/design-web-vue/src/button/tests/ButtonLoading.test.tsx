import { flushPromises, mount } from '/@tests/utils'
import { describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import Button, { ButtonLoading } from '..'
import { SearchOutlined } from '../../_util/icons'

describe('ButtonLoading', () => {
  it('renders default slot and passes Button props', () => {
    const wrapper = mount(() => (
      <ButtonLoading type="primary" size="small" block>
        Submit
      </ButtonLoading>
    ))

    expect(wrapper.find('.sue-btn').exists()).toBe(true)
    expect(wrapper.find('.sue-btn-variant-solid').exists()).toBe(true)
    expect(wrapper.find('.sue-btn-sm').exists()).toBe(true)
    expect(wrapper.find('.sue-btn-block').exists()).toBe(true)
    expect(wrapper.text()).toBe('Submit')
  })

  it('ignores external loading props', () => {
    const wrapper = mount(() => (
      <ButtonLoading {...({ loading: true } as any)}>
        Submit
      </ButtonLoading>
    ))

    expect(wrapper.find('.sue-btn-loading').exists()).toBe(false)
  })

  it('passes icon and loadingIcon slots to Button', async () => {
    let resolve!: () => void
    const onClick = vi.fn(() => new Promise<void>((_resolve) => {
      resolve = _resolve
    }))

    const wrapper = mount(() => (
      <ButtonLoading onClick={onClick}>
        {{
          icon: () => h(SearchOutlined),
          loadingIcon: () => h('span', { class: 'custom-loading' }, 'loading'),
          default: () => 'Search',
        }}
      </ButtonLoading>
    ))

    expect(wrapper.find('.anticon-search').exists()).toBe(true)
    await wrapper.find('.sue-btn').trigger('click')
    expect(wrapper.find('.custom-loading').exists()).toBe(true)

    resolve()
    await flushPromises()
    expect(wrapper.find('.sue-btn-loading').exists()).toBe(false)
  })

  it('enters loading while returned promise is pending and exits after resolve', async () => {
    let resolve!: () => void
    const onClick = vi.fn(() => new Promise<void>((_resolve) => {
      resolve = _resolve
    }))
    const wrapper = mount(() => (
      <ButtonLoading onClick={onClick}>
        Save
      </ButtonLoading>
    ))

    await wrapper.find('.sue-btn').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.sue-btn-loading').exists()).toBe(true)

    resolve()
    await flushPromises()
    expect(wrapper.find('.sue-btn-loading').exists()).toBe(false)
  })

  it('ignores repeated clicks while loading', async () => {
    let resolve!: () => void
    const onClick = vi.fn(() => new Promise<void>((_resolve) => {
      resolve = _resolve
    }))
    const wrapper = mount(() => (
      <ButtonLoading onClick={onClick}>
        Save
      </ButtonLoading>
    ))

    await wrapper.find('.sue-btn').trigger('click')
    await wrapper.find('.sue-btn').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)

    resolve()
    await flushPromises()
  })

  it('exits loading after promise rejection', async () => {
    let reject!: () => void
    const onClick = vi.fn(() => new Promise<void>((_resolve, _reject) => {
      reject = _reject
    }))
    const wrapper = mount(() => (
      <ButtonLoading onClick={onClick}>
        Save
      </ButtonLoading>
    ))

    await wrapper.find('.sue-btn').trigger('click')
    expect(wrapper.find('.sue-btn-loading').exists()).toBe(true)

    reject()
    await flushPromises()
    expect(wrapper.find('.sue-btn-loading').exists()).toBe(false)
  })

  it('does not keep loading for synchronous handlers', async () => {
    const onClick = vi.fn()
    const wrapper = mount(() => (
      <ButtonLoading onClick={onClick}>
        Save
      </ButtonLoading>
    ))

    await wrapper.find('.sue-btn').trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
    expect(wrapper.find('.sue-btn-loading').exists()).toBe(false)
  })

  it('supports Button.Loading namespace access', () => {
    expect(Button.Loading).toBe(ButtonLoading)
  })
})
