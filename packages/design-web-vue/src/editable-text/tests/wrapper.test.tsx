import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'
import EditableText, { EditableParagraph } from '..'
import ConfigProvider from '../../config-provider'
import Base from '../Base'
import { mount } from '/@tests/utils'

// Mock copy util
vi.mock('../../_util/copy', () => ({
  default: vi.fn().mockResolvedValue(undefined),
}))

const prefixCls = 'sue-editable-text'

describe('editable-text wrappers', () => {
  const errorSpy = vi.spyOn(console, 'error').mockImplementation(() => {})

  afterEach(() => {
    errorSpy.mockReset()
  })

  // ========================== Text ==========================

  describe('text', () => {
    it('should render span without level', () => {
      const wrapper = mount(EditableText, {
        slots: { default: () => 'text' },
      })
      expect(wrapper.find('span').exists()).toBe(true)
    })

    it.each([1, 2, 3, 4, 5, 6] as const)('should render h%i for level=%i', (level) => {
      const wrapper = mount(EditableText, {
        props: { level },
        slots: { default: () => 'heading' },
      })
      expect(wrapper.find(`h${level}`).exists()).toBe(true)
    })

    it('should fallback to span for invalid level', () => {
      const wrapper = mount(EditableText, {
        props: { level: 99 as any },
        slots: { default: () => 'heading' },
      })
      expect(errorSpy).toHaveBeenCalledWith(
        expect.stringContaining('EditableText only accept `1 | 2 | 3 | 4 | 5 | 6` as `level` value.'),
      )
      expect(wrapper.find('span').exists()).toBe(true)
    })

    it('should support full ellipsis config', () => {
      mount(EditableText, {
        props: {
          ellipsis: { expandable: true, rows: 3, onExpand: vi.fn() },
        },
        slots: { default: () => 'text' },
      })
      expect(errorSpy).not.toHaveBeenCalled()
    })
  })

  // ========================== Paragraph ==========================

  describe('paragraph', () => {
    it('should render div tag', () => {
      const wrapper = mount(EditableParagraph, {
        slots: { default: () => 'paragraph' },
      })
      expect(wrapper.find('div').exists()).toBe(true)
    })
  })

  // ========================== Shared Base props ==========================

  describe('base props', () => {
    it.each([
      ['secondary', `${prefixCls}-secondary`],
      ['success', `${prefixCls}-success`],
      ['warning', `${prefixCls}-warning`],
      ['danger', `${prefixCls}-danger`],
    ] as const)('type="%s" should add class %s', (type, expectedClass) => {
      const wrapper = mount(Base, {
        props: { component: 'p', type },
        slots: { default: () => 'text' },
      })
      expect(wrapper.find(`.${prefixCls}`).classes()).toContain(expectedClass)
    })

    it('should not add type class when type is not set', () => {
      const wrapper = mount(Base, {
        props: { component: 'p' },
        slots: { default: () => 'text' },
      })
      const classes = wrapper.find(`.${prefixCls}`).classes()
      expect(classes.some((c: string) => c.match(/sue-editable-text-(secondary|success|warning|danger)/))).toBe(false)
    })

    it('disabled should add disabled class', () => {
      const wrapper = mount(Base, {
        props: { component: 'p', disabled: true },
        slots: { default: () => 'text' },
      })
      expect(wrapper.find(`.${prefixCls}`).classes()).toContain(`${prefixCls}-disabled`)
    })

    it('disabled=false should not add disabled class', () => {
      const wrapper = mount(Base, {
        props: { component: 'p', disabled: false },
        slots: { default: () => 'text' },
      })
      expect(wrapper.find(`.${prefixCls}`).classes()).not.toContain(`${prefixCls}-disabled`)
    })

    it('rootClass should be applied', () => {
      const wrapper = mount(Base, {
        props: { component: 'p', rootClass: 'custom-root' },
        slots: { default: () => 'text' },
      })
      expect(wrapper.find(`.${prefixCls}`).classes()).toContain('custom-root')
    })

    it('component="a" should render anchor without editable text link class', () => {
      const wrapper = mount(Base, {
        props: { component: 'a' },
        slots: { default: () => 'text' },
      })
      expect(wrapper.find('a').exists()).toBe(true)
      expect(wrapper.find(`.${prefixCls}`).classes()).not.toContain(`${prefixCls}-link`)
    })

    it('should pass data-* attributes', () => {
      const wrapper = mount(Base, {
        props: { component: 'p' },
        attrs: { 'data-testid': 'my-text' },
        slots: { default: () => 'text' },
      })
      expect(wrapper.find('[data-testid="my-text"]').exists()).toBe(true)
    })
  })

  // ========================== ConfigProvider ==========================

  describe('configProvider', () => {
    it('should support direction from ConfigProvider', () => {
      const wrapper = mount({
        render() {
          return h(ConfigProvider, { direction: 'rtl' }, {
            default: () => h(EditableParagraph, null, { default: () => 'text' }),
          })
        },
      })
      expect(wrapper.find(`.${prefixCls}`).classes()).toContain(`${prefixCls}-rtl`)
    })

    it('should support component-level direction over ConfigProvider', () => {
      const wrapper = mount({
        render() {
          return h(ConfigProvider, { direction: 'rtl' }, {
            default: () => h(EditableParagraph, { direction: 'ltr' }, { default: () => 'text' }),
          })
        },
      })
      expect(wrapper.find(`.${prefixCls}`).classes()).not.toContain(`${prefixCls}-rtl`)
    })
  })

  describe('install', () => {
    it('should install text and paragraph components', () => {
      const component = vi.fn()
      ;(EditableText as any).install({ component })
      expect(component).toHaveBeenCalledWith('SueEditableText', EditableText)
      expect(component).toHaveBeenCalledWith('SueEditableParagraph', EditableParagraph)
    })
  })
})
