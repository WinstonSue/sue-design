import type { DrawerHookAPI } from '..'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, nextTick } from 'vue'
import Drawer, { useDrawer } from '..'
import ConfigProvider from '../../config-provider'
import { mount, waitFakeTimer } from '/@tests/utils'

async function waitDrawerRender() {
  await nextTick()
  await nextTick()
}

describe('drawer.useDrawer', () => {
  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(async () => {
    ConfigProvider.config({ holderRender: undefined })
    document.body.innerHTML = ''
    vi.clearAllTimers()
    vi.useRealTimers()
  })

  function mountDrawerHook(options: { prefixCls?: string } = {}) {
    let api!: DrawerHookAPI
    const App = defineComponent({
      setup() {
        const [drawerApi, ContextHolder] = useDrawer()
        api = drawerApi

        return () => {
          return options.prefixCls
            ? (
                <ConfigProvider prefixCls={options.prefixCls}>
                  <ContextHolder />
                </ConfigProvider>
              )
            : <ContextHolder />
        }
      },
    })

    const wrapper = mount(App, { attachTo: document.body })
    return {
      wrapper,
      getApi: () => api,
    }
  }

  it('opens drawer with title and content', async () => {
    const { wrapper, getApi } = mountDrawerHook()

    getApi().open({
      title: 'Hook Drawer',
      content: <p class="hook-drawer-content">Content</p>,
    })
    await waitDrawerRender()

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Hook Drawer')
    expect(document.querySelector('.hook-drawer-content')?.textContent).toBe('Content')

    wrapper.unmount()
  })

  it('destroys opened drawer', async () => {
    const { wrapper, getApi } = mountDrawerHook()
    const instance = getApi().open({
      title: 'Destroy Drawer',
      content: 'Destroy content',
      afterOpenChange: (open) => {
        if (!open) {
          vi.runAllTimers()
        }
      },
    })
    await waitDrawerRender()

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Destroy Drawer')

    instance.destroy()
    await waitFakeTimer(50, 20)

    expect(document.querySelector('.sue-drawer-title')).toBeNull()

    wrapper.unmount()
  })

  it('updates opened drawer config', async () => {
    const { wrapper, getApi } = mountDrawerHook()
    const instance = getApi().open({
      title: 'Before',
      content: <span class="drawer-before">Before content</span>,
    })
    await waitDrawerRender()

    instance.update({
      title: 'After',
      content: <span class="drawer-after">After content</span>,
    })
    await waitDrawerRender()

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('After')
    expect(document.querySelector('.drawer-before')).toBeNull()
    expect(document.querySelector('.drawer-after')?.textContent).toBe('After content')

    wrapper.unmount()
  })

  it('supports functional update', async () => {
    const { wrapper, getApi } = mountDrawerHook()
    const instance = getApi().open({
      title: 'Functional Before',
      content: 'Before content',
    })
    await waitDrawerRender()

    instance.update(prev => ({
      ...prev,
      title: 'Functional After',
      content: <span class="functional-after">After content</span>,
    }))
    await waitDrawerRender()

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Functional After')
    expect(document.querySelector('.functional-after')?.textContent).toBe('After content')

    wrapper.unmount()
  })

  it('closes when close button is clicked and calls onClose', async () => {
    const onClose = vi.fn()
    const { wrapper, getApi } = mountDrawerHook()

    getApi().open({
      title: 'Close Drawer',
      content: 'Close content',
      onClose,
      afterOpenChange: (open) => {
        if (!open) {
          vi.runAllTimers()
        }
      },
    })
    await waitDrawerRender()

    ;(document.querySelector('.sue-drawer-close') as HTMLButtonElement).click()
    await waitFakeTimer(50, 20)

    expect(onClose).toHaveBeenCalledTimes(1)
    expect(document.querySelector('.sue-drawer-title')).toBeNull()

    wrapper.unmount()
  })

  it('inherits prefixCls from ConfigProvider', async () => {
    const { wrapper, getApi } = mountDrawerHook({ prefixCls: 'custom' })

    getApi().open({
      title: 'Prefix Drawer',
      content: 'Prefix content',
    })
    await waitDrawerRender()

    expect(document.querySelector('.custom-drawer-title')?.textContent).toBe('Prefix Drawer')

    wrapper.unmount()
  })

  it('Drawer.open renders, updates and destroys drawer without context holder', async () => {
    const instance = Drawer.open({
      title: 'Static Drawer',
      content: <span class="static-drawer-before">Before content</span>,
    })

    await waitDrawerRender()

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Static Drawer')
    expect(document.querySelector('.static-drawer-before')?.textContent).toBe('Before content')

    instance.update({
      title: 'Updated Static Drawer',
      content: <span class="static-drawer-after">After content</span>,
    })
    await waitDrawerRender()

    expect(document.querySelector('.sue-drawer-title')?.textContent).toBe('Updated Static Drawer')
    expect(document.querySelector('.static-drawer-before')).toBeNull()
    expect(document.querySelector('.static-drawer-after')?.textContent).toBe('After content')

    instance.destroy()
    await waitFakeTimer(500, 20)

    expect(document.querySelector('.sue-drawer-title')).toBeNull()
  })

  it('Drawer.open supports holderRender config', async () => {
    const holderRender = vi.fn(children => (
      <div data-drawer-open-holder="true">{children}</div>
    ))
    ConfigProvider.config({ holderRender })

    const instance = Drawer.open({
      title: 'Holder Drawer',
      content: 'Holder content',
    })

    await waitDrawerRender()

    expect(holderRender).toHaveBeenCalled()
    expect(document.querySelector('[data-drawer-open-holder="true"]')).toBeTruthy()
    expect(document.body.textContent).toContain('Holder Drawer')

    instance.destroy()
    await waitFakeTimer(500, 20)
    ConfigProvider.config({ holderRender: undefined })
  })

  it('exposes useDrawer on Drawer component', () => {
    expect(Drawer.useDrawer).toBe(useDrawer)
  })

  it('exposes open on Drawer component', () => {
    expect(Drawer.open).toBeTypeOf('function')
  })
})
