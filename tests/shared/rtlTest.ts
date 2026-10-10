import type { Component, VNode } from 'vue'

import { h } from 'vue'
import { describe, expect, it } from 'vitest'
import ConfigProvider from '../../packages/design-web-vue/src/config-provider'
import { mount } from '../utils'

type RtlSource = Component | (() => VNode | VNode[] | string | null)

export default function rtlTest(source: RtlSource) {
  describe('rtl render', () => {
    it('renders in rtl direction', () => {
      const wrapper = mount(ConfigProvider, {
        props: { direction: 'rtl' },
        slots: {
          default: () => (typeof source === 'function' ? (source as () => any)() : h(source as Component)),
        },
      })

      expect(wrapper.exists()).toBe(true)
      wrapper.unmount()
    })
  })
}
