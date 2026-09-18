import { describe, expect, it, vi } from 'vitest'
import { nextTick, ref } from 'vue'
import Popconfirm from '..'
import ConfigProvider from '../../config-provider'
import { mount } from '/@tests/utils'

describe('popconfirm', () => {
  // ========================= Basic =========================
  it('renders trigger element', () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Are you sure?' },
      slots: {
        default: () => <button>Delete</button>,
      },
    })
    expect(wrapper.find('button').text()).toBe('Delete')
  })

  it('opens on click by default', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?' },
      slots: {
        default: () => <button>Click</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const popup = document.querySelector('.sue-popconfirm')
    expect(popup).toBeTruthy()
    wrapper.unmount()
  })

  it('shows title in popup', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Delete this item?' },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const title = document.querySelector('.sue-popconfirm-title')
    expect(title?.textContent).toBe('Delete this item?')
    wrapper.unmount()
  })

  it('shows description in popup', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', description: 'This action cannot be undone.' },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const desc = document.querySelector('.sue-popconfirm-description')
    expect(desc?.textContent).toBe('This action cannot be undone.')
    wrapper.unmount()
  })

  it('ConfigProvider tooltip config should not leak into Popconfirm', async () => {
    const wrapper = mount(ConfigProvider, {
      props: {
        tooltip: {
          class: 'custom-tooltip-root',
          styles: {
            arrow: { background: 'red' },
          },
        },
      },
      slots: {
        default: () => (
          <Popconfirm title="Are you sure?" open>
            <span>Delete</span>
          </Popconfirm>
        ),
      },
      attachTo: document.body,
    })

    await nextTick()
    await nextTick()

    const popconfirm = document.querySelector<HTMLElement>('.sue-popconfirm')
    expect(popconfirm).not.toHaveClass('custom-tooltip-root')

    const arrow = document.querySelector<HTMLElement>('.sue-popconfirm-arrow')
    if (arrow) {
      expect(arrow).not.toHaveStyle({ background: 'red' })
    }
    wrapper.unmount()
    document.body.innerHTML = ''
  })

  // ========================= Buttons =========================
  it('renders OK and Cancel buttons', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?' },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const buttons = document.querySelectorAll('.sue-popconfirm-buttons .sue-btn')
    expect(buttons.length).toBe(2)
    wrapper.unmount()
  })

  it('supports custom okText and cancelText', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', okText: 'Yes', cancelText: 'No' },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const buttons = document.querySelectorAll('.sue-popconfirm-buttons .sue-btn')
    expect(buttons[0]?.textContent).toBe('No')
    expect(buttons[1]?.textContent).toBe('Yes')
    wrapper.unmount()
  })

  it('hides cancel button when showCancel is false', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', showCancel: false },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const buttons = document.querySelectorAll('.sue-popconfirm-buttons .sue-btn')
    // Only the OK button
    expect(buttons.length).toBe(1)
    wrapper.unmount()
  })

  // ========================= Events =========================
  it('emits confirm on OK click', async () => {
    const onConfirm = vi.fn()
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', onConfirm },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const buttons = document.querySelectorAll('.sue-popconfirm-buttons .sue-btn')
    const okButton = buttons[buttons.length - 1] as HTMLElement
    okButton.click()
    await nextTick()
    expect(onConfirm).toHaveBeenCalled()
    wrapper.unmount()
  })

  it('emits cancel on Cancel click', async () => {
    const onCancel = vi.fn()
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?' },
      attrs: { onCancel },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const buttons = document.querySelectorAll('.sue-popconfirm-buttons .sue-btn')
    const cancelButton = buttons[0] as HTMLElement
    cancelButton.click()
    await nextTick()
    expect(onCancel).toHaveBeenCalled()
    wrapper.unmount()
  })

  // ========================= Disabled =========================
  it('does not open when disabled', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', disabled: true },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const popup = document.querySelector('.sue-popconfirm')
    // Should not be visible
    expect(popup?.classList.contains('sue-zoom-big-appear-active') ?? false).toBe(false)
    wrapper.unmount()
  })

  // ========================= Controlled =========================
  it('supports controlled open', async () => {
    const open = ref(false)
    const wrapper = mount({
      render() {
        return (
          <Popconfirm title="Sure?" open={open.value}>
            <button>Del</button>
          </Popconfirm>
        )
      },
    }, { attachTo: document.body })

    let popup = document.querySelector('.sue-popconfirm')
    // Initially not visible (open=false)
    expect(popup?.classList.contains('sue-zoom-big-appear-active') ?? false).toBe(false)

    open.value = true
    await nextTick()
    await nextTick()
    popup = document.querySelector('.sue-popconfirm')
    expect(popup).toBeTruthy()
    wrapper.unmount()
  })

  // ========================= Icon =========================
  it('shows default icon', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?' },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const icon = document.querySelector('.sue-popconfirm-message-icon .sue-icon')
    expect(icon).toBeTruthy()
    wrapper.unmount()
  })

  it('supports custom icon via prop', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', icon: <span class="custom-icon">!</span> },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const icon = document.querySelector('.sue-popconfirm-message-icon .custom-icon')
    expect(icon).toBeTruthy()
    wrapper.unmount()
  })

  // ========================= Slots =========================
  it('supports title slot', async () => {
    const wrapper = mount(Popconfirm, {
      props: {},
      slots: {
        default: () => <button>Del</button>,
        title: () => <span class="slot-title">Slot Title</span>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const title = document.querySelector('.sue-popconfirm-title .slot-title')
    expect(title?.textContent).toBe('Slot Title')
    wrapper.unmount()
  })

  it('supports description slot', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?' },
      slots: {
        default: () => <button>Del</button>,
        description: () => <span class="slot-desc">Slot Description</span>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const desc = document.querySelector('.sue-popconfirm-description .slot-desc')
    expect(desc?.textContent).toBe('Slot Description')
    wrapper.unmount()
  })

  // ========================= okButtonProps / cancelButtonProps =========================
  it('supports okButtonProps', async () => {
    const wrapper = mount(Popconfirm, {
      props: {
        title: 'Sure?',
        okButtonProps: { danger: true },
      },
      slots: {
        default: () => <button>Del</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const buttons = document.querySelectorAll('.sue-popconfirm-buttons .sue-btn')
    const okButton = buttons[buttons.length - 1]
    expect(okButton?.classList.contains('sue-btn-color-dangerous')).toBe(true)
    wrapper.unmount()
  })

  // ========================= Placement =========================
  it('supports placement prop', () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Sure?', placement: 'bottom' },
      slots: {
        default: () => <button>Del</button>,
      },
    })
    expect(wrapper.find('button').exists()).toBe(true)
  })

  // ========================= Snapshot =========================
  it('matches snapshot', async () => {
    const wrapper = mount(Popconfirm, {
      props: { title: 'Are you sure?', description: 'This cannot be undone.' },
      slots: {
        default: () => <button>Delete</button>,
      },
      attachTo: document.body,
    })
    await wrapper.find('button').trigger('click')
    await nextTick()
    await nextTick()
    const popup = document.querySelector('.sue-popconfirm-inner-content')
    expect(popup?.innerHTML).toMatchSnapshot()
    wrapper.unmount()
  })
})
