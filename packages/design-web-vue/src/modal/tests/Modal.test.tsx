import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick } from 'vue'
import Modal from '..'
import ConfigProvider from '../../config-provider'
import zhCN from '../../locale/zh_CN'
import Popover from '../../popover'
import { mount, waitFakeTimer } from '/@tests/utils'

describe('modal static', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(async () => {
    Modal.destroyAll()
    ConfigProvider.config({ holderRender: undefined, locale: undefined })
    await waitFakeTimer(1, 5)
    vi.useRealTimers()
    document.body.innerHTML = ''
  })

  it('modal.info should not show cancel button by default', async () => {
    Modal.info({
      title: 'This is a notification message',
      content: 'some messages',
    })

    await waitFakeTimer(1, 5)

    expect(document.querySelectorAll('.sue-modal-confirm-btns .sue-btn')).toHaveLength(1)
  })

  it('modal.confirm should show cancel button by default', async () => {
    Modal.confirm({
      title: 'This is a confirm message',
      content: 'some messages',
    })

    await waitFakeTimer(1, 5)

    expect(document.querySelectorAll('.sue-modal-confirm-btns .sue-btn')).toHaveLength(2)
  })

  it('modal.confirm should support locale from holderRender config', async () => {
    ConfigProvider.config({
      holderRender: children => (
        <ConfigProvider locale={zhCN}>
          {children}
        </ConfigProvider>
      ),
    })

    Modal.confirm({
      title: '标题',
      content: '内容',
    })

    await waitFakeTimer(1, 5)

    const buttons = Array.from(document.querySelectorAll('.sue-modal-confirm-btns .sue-btn'))
      .map(node => node.textContent?.replace(/\s+/g, '').trim())

    expect(buttons).toEqual(['取消', '确定'])
  })

  it('modal.confirm should support locale from global config', async () => {
    ConfigProvider.config({ locale: zhCN })

    Modal.confirm({
      title: '标题',
      content: '内容',
    })

    await waitFakeTimer(1, 5)

    const buttons = Array.from(document.querySelectorAll('.sue-modal-confirm-btns .sue-btn'))
      .map(node => node.textContent?.replace(/\s+/g, '').trim())

    expect(buttons).toEqual(['取消', '确定'])
  })

  it('modal.confirm should support hiding footer', async () => {
    Modal.confirm({
      title: 'No footer',
      content: 'some messages',
      footer: null,
    })

    await waitFakeTimer(1, 5)

    expect(document.querySelector('.sue-modal-confirm-btns')).toBeNull()
  })

  it('modal.confirm should support footer render function', async () => {
    const footer = vi.fn(({ originNode, extra }) => (
      <div class="custom-confirm-footer">
        <span class="origin-node">{originNode}</span>
        <extra.CancelBtn />
        <button type="button">Custom</button>
        <extra.OkBtn />
      </div>
    ))

    Modal.confirm({
      title: 'Custom footer',
      content: 'some messages',
      footer,
    })

    await waitFakeTimer(1, 5)

    expect(footer).toHaveBeenCalled()
    expect(footer.mock.calls.at(-1)?.[0].originNode).toBeTruthy()
    expect(footer.mock.calls.at(-1)?.[0].extra.OkBtn).toBeTruthy()
    expect(footer.mock.calls.at(-1)?.[0].extra.CancelBtn).toBeTruthy()
    expect(document.querySelector('.custom-confirm-footer')).toBeTruthy()
    expect(document.querySelector('.custom-confirm-footer .origin-node')).toBeTruthy()
    expect(document.querySelector('.custom-confirm-footer')?.textContent).toContain('Custom')
    expect(document.querySelectorAll('.custom-confirm-footer .sue-btn').length).toBeGreaterThanOrEqual(2)
  })

  it('modal.open should render, update and destroy regular modal', async () => {
    const instance = Modal.open({
      title: 'Open Modal',
      content: <span class="modal-open-before">Before content</span>,
    })

    await waitFakeTimer(1, 5)

    expect(document.querySelector('.sue-modal-title')?.textContent).toBe('Open Modal')
    expect(document.querySelector('.modal-open-before')?.textContent).toBe('Before content')

    instance.update({
      title: 'Updated Modal',
      content: <span class="modal-open-after">After content</span>,
    })
    await waitFakeTimer(1, 5)

    expect(document.querySelector('.sue-modal-title')?.textContent).toBe('Updated Modal')
    expect(document.querySelector('.modal-open-before')).toBeNull()
    expect(document.querySelector('.modal-open-after')?.textContent).toBe('After content')

    instance.destroy()
    await waitFakeTimer(500, 20)

    expect(document.querySelector('.sue-modal-title')).toBeNull()
  })

  it('modal.open should support holderRender config', async () => {
    const holderRender = vi.fn(children => (
      <div data-modal-open-holder="true">{children}</div>
    ))
    ConfigProvider.config({ holderRender })

    const instance = Modal.open({
      title: 'Holder Modal',
      content: 'Holder content',
    })

    await waitFakeTimer(1, 5)

    expect(holderRender).toHaveBeenCalled()
    expect(document.querySelector('[data-modal-open-holder="true"]')).toBeTruthy()
    expect(document.body.textContent).toContain('Holder Modal')

    instance.destroy()
    await waitFakeTimer(500, 20)
  })

  it('useModal.confirm should support footer render function', async () => {
    const footer = vi.fn(({ extra }) => (
      <div class="hook-confirm-footer">
        <extra.CancelBtn />
        <extra.OkBtn />
      </div>
    ))
    let modalApi!: ReturnType<typeof Modal.useModal>[0]

    const App = defineComponent(() => {
      const [api, ContextHolder] = Modal.useModal()
      modalApi = api
      return () => <ContextHolder />
    })

    const wrapper = mount(App, { attachTo: document.body })
    modalApi.confirm({
      title: 'Hook confirm footer',
      content: 'some messages',
      footer,
    })

    await nextTick()
    await nextTick()

    expect(footer).toHaveBeenCalled()
    expect(document.querySelector('.hook-confirm-footer')).toBeTruthy()
    expect(document.querySelectorAll('.hook-confirm-footer .sue-btn')).toHaveLength(2)

    wrapper.unmount()
  })
})

describe('modal integration', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(async () => {
    document.body.innerHTML = ''
    vi.clearAllTimers()
    vi.useRealTimers()
  })

  it('keeps focus on a body-mounted popover input when modal is open', async () => {
    mount(Modal, {
      attachTo: document.body,
      props: {
        open: true,
        title: 'Modal with Popover',
        styles: {
          wrapper: {
            position: 'fixed',
          },
        },
      },
      slots: {
        default: () => (
          <Popover
            open
            trigger="click"
            content={<input id="modal-popover-input" />}
          >
            <input id="modal-popover-trigger" readonly />
          </Popover>
        ),
      },
    })

    await waitFakeTimer(20, 10)

    const popupInput = document.getElementById('modal-popover-input') as HTMLInputElement | null
    const modalElement = document.querySelector('.sue-modal')
    expect(popupInput).not.toBeNull()
    expect(modalElement?.contains(popupInput!)).toBe(false)

    popupInput!.focus()
    await waitFakeTimer(1, 5)

    expect(document.activeElement).toBe(popupInput)
  })

  it('keeps focus on a click-triggered popover input when modal is open', async () => {
    mount(Modal, {
      attachTo: document.body,
      props: {
        open: true,
        title: 'Modal with Click Popover',
        styles: {
          wrapper: {
            position: 'fixed',
          },
        },
      },
      slots: {
        default: () => (
          <Popover
            trigger="click"
            content={<input id="modal-click-popover-input" />}
          >
            <input id="modal-click-popover-trigger" readonly />
          </Popover>
        ),
      },
    })

    await waitFakeTimer(20, 10)
    const triggerInput = document.getElementById('modal-click-popover-trigger')
    expect(triggerInput).not.toBeNull()
    triggerInput!.dispatchEvent(new MouseEvent('click', { bubbles: true }))
    await waitFakeTimer(20, 10)

    const popupInput = document.getElementById('modal-click-popover-input') as HTMLInputElement | null
    const modalElement = document.querySelector('.sue-modal')
    expect(popupInput).not.toBeNull()
    expect(modalElement?.contains(popupInput!)).toBe(false)

    popupInput!.focus()
    await waitFakeTimer(1, 5)

    expect(document.activeElement).toBe(popupInput)
  })

  it('does not render footer for regular modal', async () => {
    const wrapper = mount(Modal, {
      attachTo: document.body,
      props: {
        open: true,
        title: 'Modal without footer',
      },
      slots: {
        default: () => 'Content',
      },
    })

    await waitFakeTimer(20, 10)

    expect(document.querySelector('.sue-modal')).toBeTruthy()
    expect(document.querySelector('.sue-modal-footer')).toBeNull()

    wrapper.unmount()
  })
})
