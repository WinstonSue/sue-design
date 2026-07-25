import type { Component } from 'vue'

import { describe, expect, it } from 'vitest'
import { mount } from '../utils'

export default function mountTest(Component: Component) {
  describe('mount and unmount', () => {
    it('mounts without crashing', () => {
      const wrapper = mount(Component)

      expect(wrapper.exists()).toBe(true)
      expect(() => wrapper.unmount()).not.toThrow()
    })
  })
}
