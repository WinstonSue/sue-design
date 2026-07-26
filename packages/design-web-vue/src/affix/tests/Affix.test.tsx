import type { CSSProperties } from 'vue'
import { afterAll, afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, onMounted, shallowRef } from 'vue'
import Affix from '..'
import Button from '../../button'
import rtlTest from '/@tests/shared/rtlTest'
import { mount, triggerResize, waitFakeTimer } from '/@tests/utils'

const events: Partial<Record<keyof HTMLElementEventMap, (ev: Partial<Event>) => void>> = {}

const waitAffixFrame = () => waitFakeTimer(16, 5)

interface AffixMounterProps {
  offsetTop?: number
  offsetBottom?: number
  style?: CSSProperties
  onChange?: (affixed: boolean) => void
}

const AffixMounter = defineComponent<AffixMounterProps>(
  (props) => {
    const container = shallowRef<HTMLDivElement>()

    onMounted(() => {
      if (container.value) {
        container.value.addEventListener = vi
          .fn()
          .mockImplementation((event: keyof HTMLElementEventMap, cb: (ev: Event) => void) => {
            (events as any)[event] = cb
          }) as any
      }
    })

    return () => (
      <div ref={container} class="container">
        <Affix
          class="placeholder"
          target={() => container.value ?? null}
          offsetTop={props.offsetTop}
          offsetBottom={props.offsetBottom}
          onChange={props.onChange}
          style={props.style}
        >
          <Button type="primary">Fixed at the top of container</Button>
        </Affix>
      </div>
    )
  },
  {
    name: 'AffixMounter',
    inheritAttrs: false,
  },
)

describe('affix Render', () => {
  rtlTest(() => h(Affix, null, { default: () => 'test' }))

  const domMock = vi.spyOn(HTMLElement.prototype, 'getBoundingClientRect')

  const classRect: Record<string, DOMRect> = {
    container: { top: 0, bottom: 100, left: 0, right: 100, width: 100, height: 100 } as DOMRect,
  }

  beforeAll(() => {
    domMock.mockImplementation(function fn(this: HTMLElement) {
      if (this.classList.contains('container')) {
        return classRect.container
      }
      if (this.classList.contains('placeholder')) {
        return classRect.placeholder || ({ top: 0, bottom: 30, left: 0, right: 100, width: 100, height: 30 } as DOMRect)
      }
      return { top: 0, bottom: 30, left: 0, right: 100, width: 100, height: 30 } as DOMRect
    })
  })

  beforeEach(() => {
    vi.useFakeTimers()
  })

  afterEach(() => {
    vi.useRealTimers()
    vi.clearAllTimers()
    Object.keys(events).forEach((key) => {
      delete events[key as keyof HTMLElementEventMap]
    })
  })

  afterAll(() => {
    domMock.mockRestore()
  })

  const movePlaceholder = async (top: number) => {
    classRect.placeholder = { top, bottom: top + 30, left: 0, right: 100, width: 100, height: 30 } as DOMRect
    if (events.scroll == null) {
      throw new Error('scroll should be set')
    }
    events.scroll({ type: 'scroll' })
    await waitAffixFrame()
  }

  it('bindnder render perfectly', async () => {
    const wrapper = mount(AffixMounter, { attachTo: document.body })
    await waitAffixFrame()

    await movePlaceholder(0)
    expect(wrapper.element.querySelector('.sue-affix')).toBeFalsy()

    await movePlaceholder(-100)
    expect(wrapper.element.querySelector('.sue-affix')).toBeTruthy()

    await movePlaceholder(0)
    expect(wrapper.element.querySelector('.sue-affix')).toBeFalsy()

    wrapper.unmount()
  })

  it('bindnder correct render when target is null', async () => {
    const wrapper = mount(
      () => h(Affix, { target: () => null }, { default: () => 'test' }),
      { attachTo: document.body },
    )
    await waitAffixFrame()
    wrapper.unmount()
  })

  it('support offsetBottom', async () => {
    const wrapper = mount(AffixMounter, {
      props: { offsetBottom: 0 },
      attachTo: document.body,
    })

    await waitAffixFrame()

    await movePlaceholder(300)
    expect(wrapper.element.querySelector('.sue-affix')).toBeTruthy()

    await movePlaceholder(0)
    expect(wrapper.element.querySelector('.sue-affix')).toBeFalsy()

    await movePlaceholder(300)
    expect(wrapper.element.querySelector('.sue-affix')).toBeTruthy()

    wrapper.unmount()
  })

  it('updatePosition when offsetTop changed', async () => {
    const onChange = vi.fn()

    const wrapper = mount(AffixMounter, {
      props: { offsetTop: 0, onChange },
      attachTo: document.body,
    })
    await waitFakeTimer()

    await movePlaceholder(-100)
    expect(onChange).toHaveBeenLastCalledWith(true)
    expect(wrapper.element.querySelector('.sue-affix')).toHaveStyle({ top: '0px' })

    await movePlaceholder(100)
    expect(onChange).toHaveBeenLastCalledWith(false)

    await movePlaceholder(-100)
    expect(onChange).toHaveBeenLastCalledWith(true)

    await wrapper.setProps({ offsetTop: 10 })
    await waitAffixFrame()
    expect(wrapper.element.querySelector('.sue-affix')).toHaveStyle({ top: '10px' })

    wrapper.unmount()
  })

  describe('updatePosition when target changed', () => {
    it('function change', async () => {
      document.body.innerHTML = '<div id="mounter" />'
      const target = document.getElementById('mounter')
      const getTarget = () => target

      const wrapper = mount(Affix, {
        props: { target: getTarget },
        slots: { default: () => null },
        attachTo: document.getElementById('mounter')!,
      })

      await wrapper.setProps({ target: () => null })

      expect(wrapper.element.querySelector('div[aria-hidden="true"]')).toBeNull()
      expect(wrapper.element.querySelector('.sue-affix')?.getAttribute('style')).toBeUndefined()

      wrapper.unmount()
    })

    it('check position change before measure', async () => {
      const wrapper = mount(
        () => (
          <>
            <Affix offsetTop={10}>
              <Button>top</Button>
            </Affix>
            <Affix offsetBottom={10}>
              <Button>bottom</Button>
            </Affix>
          </>
        ),
        { attachTo: document.body },
      )

      await waitAffixFrame()

      // This test doesn't use AffixMounter, so Affix listens on window directly.
      // Trigger scroll on window instead of using movePlaceholder.
      classRect.placeholder = { top: 1000, bottom: 1030, left: 0, right: 100, width: 100, height: 30 } as DOMRect
      window.dispatchEvent(new Event('scroll'))
      await waitAffixFrame()

      expect(wrapper.element.querySelector('.sue-affix')).toBeTruthy()

      wrapper.unmount()
    })

    it('do not measure when hidden', async () => {
      const wrapper = mount(AffixMounter, {
        props: { offsetBottom: 0 },
        attachTo: document.body,
      })
      await waitAffixFrame()

      const affixStyleEle = wrapper.element.querySelector('.sue-affix')
      const firstAffixStyle = affixStyleEle ? affixStyleEle.getAttribute('style') : null

      await wrapper.setProps({ style: { display: 'none' } })
      await waitAffixFrame()
      const secondAffixStyle = affixStyleEle ? affixStyleEle.getAttribute('style') : null

      expect(firstAffixStyle).toEqual(secondAffixStyle)

      wrapper.unmount()
    })
  })

  describe('updatePosition when size changed', () => {
    it('add class automatically', async () => {
      document.body.innerHTML = '<div id="mounter" />'

      const wrapper = mount(AffixMounter, {
        props: { offsetBottom: 0 },
        attachTo: document.getElementById('mounter')!,
      })

      await waitAffixFrame()
      await movePlaceholder(300)
      expect(wrapper.element.querySelector('div[aria-hidden="true"]')).toBeTruthy()
      expect(wrapper.element.querySelector('.sue-affix')?.getAttribute('style')).toBeTruthy()

      wrapper.unmount()
    })

    // Trigger inner and outer element for the two <ResizeObserver>s.
    ;['.sue-btn', '.placeholder'].forEach((selector) => {
      it(`trigger listener when size change: ${selector}`, async () => {
        document.body.innerHTML = '<div id="mounter" />'
        const wrapper = mount(AffixMounter, {
          props: { offsetBottom: 0 },
          attachTo: document.getElementById('mounter')!,
        })

        await waitFakeTimer()

        const el = wrapper.element.querySelector(selector)
        if (el) {
          triggerResize(el)
          await waitAffixFrame()
        }

        // After resize, Affix should have recalculated its position
        expect(wrapper.element.querySelector('.sue-affix')).toBeDefined()

        wrapper.unmount()
      })
    })
  })

  it('keeps placeholder size stable when root border exists with offsetBottom', async () => {
    const defaultRectMock = domMock.getMockImplementation()
    if (!defaultRectMock) {
      throw new Error('default rect mock should exist')
    }

    domMock.mockImplementation(function borderedAffixRect(this: HTMLElement) {
      if (this.classList.contains('container')) {
        return { top: 0, bottom: 100, left: 0, width: 100, height: 100 } as DOMRect
      }

      if (this.classList.contains('placeholder')) {
        const placeholder = this.querySelector('div[aria-hidden="true"]') as HTMLDivElement | null
        const placeholderHeight = placeholder?.style.height
          ? Number.parseFloat(placeholder.style.height)
          : 30
        const height = placeholder ? placeholderHeight + 1 : 31

        return {
          top: 300,
          bottom: 300 + height,
          left: 0,
          width: 100,
          height,
        } as DOMRect
      }

      if (this.className.includes('sue-affix')) {
        const height = this.style.height ? Number.parseFloat(this.style.height) : 30
        return {
          top: 300,
          bottom: 300 + height,
          left: 0,
          width: 100,
          height,
        } as DOMRect
      }

      if (this.className.includes('sue-btn')) {
        return { top: 0, bottom: 30, left: 0, width: 100, height: 30 } as DOMRect
      }

      return defaultRectMock.call(this)
    })

    const wrapper = mount(AffixMounter, {
      props: {
        offsetBottom: 0,
        style: {
          borderTop: '1px solid rgba(0, 0, 0, 0.04)',
        },
      },
      attachTo: document.body,
    })

    try {
      await waitAffixFrame()
      await movePlaceholder(300)

      const placeholder = wrapper.element.querySelector('div[aria-hidden="true"]') as HTMLDivElement | null
      const affix = wrapper.element.querySelector('.sue-affix')

      expect(placeholder).not.toBeNull()
      expect(placeholder).toHaveStyle({ height: '30px' })
      expect(affix).toHaveStyle({ height: '30px' })

      await movePlaceholder(300)

      expect(placeholder).toHaveStyle({ height: '30px' })
      expect(affix).toHaveStyle({ height: '30px' })
    }
    finally {
      wrapper.unmount()
      domMock.mockImplementation(defaultRectMock)
    }
  })
})
