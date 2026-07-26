import { describe, expect, it } from 'vitest'
import DatePicker from '..'
import { mount } from '/@tests/utils'

const { QuarterPicker } = DatePicker

describe('quarter-picker', () => {
  it('should support style prop', () => {
    const wrapper = mount(QuarterPicker, {
      props: {
        style: { width: '400px' },
      },
    })

    expect((wrapper.find('.sue-picker').element as HTMLElement).style.width).toBe('400px')
  })
})
