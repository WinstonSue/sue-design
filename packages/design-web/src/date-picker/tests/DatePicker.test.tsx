import dayjs from 'dayjs'
import { afterEach, beforeEach, describe, expect, it } from 'vitest'
import { nextTick } from 'vue'
import DatePicker from '..'
import { mount, resetMockDate, setMockDate } from '/@tests/utils'

function getCell(text: string) {
  return Array.from(document.querySelectorAll('.yc-picker-cell')).find(cell => cell.textContent?.trim() === text)
}

describe('date-picker', () => {
  beforeEach(() => {
    setMockDate(dayjs('2016-11-22').valueOf())
  })

  afterEach(() => {
    resetMockDate()
  })

  it('should render correctly', () => {
    const wrapper = mount(DatePicker)
    expect(wrapper.find('.yc-picker').exists()).toBe(true)
  })

  it('should use default placeholder when placeholder is undefined', () => {
    const wrapper = mount(DatePicker, {
      props: {
        placeholder: undefined,
      },
    })

    expect(wrapper.find('input').attributes('placeholder')).toBe('Select date')
  })

  it('should pass inputReadOnly to inner picker input', () => {
    const wrapper = mount(DatePicker, {
      props: {
        inputReadOnly: true,
      },
    })

    expect((wrapper.find('input').element as HTMLInputElement).readOnly).toBe(true)
  })

  it('should support disabledDate', async () => {
    const wrapper = mount(DatePicker, {
      props: {
        open: true,
        disabledDate: (current: dayjs.Dayjs) => current && current < dayjs().endOf('day'),
      },
      attachTo: document.body,
    })
    await nextTick()

    expect(getCell('21')?.className).toContain('yc-picker-cell-disabled')
    expect(getCell('23')?.className).not.toContain('yc-picker-cell-disabled')

    await wrapper.setProps({ open: false })
    await nextTick()
    wrapper.unmount()
  })

  it('should render time columns based on showTime options', async () => {
    const wrapper = mount(DatePicker, {
      props: {
        open: true,
        defaultValue: dayjs(),
        showTime: { showHour: true, showMinute: true },
        format: 'YYYY-MM-DD',
      },
      attachTo: document.body,
    })
    await nextTick()

    const columns = document.querySelectorAll('.yc-picker-time-panel-column')
    expect(columns.length).toBe(2)
    expect(columns[0]?.querySelectorAll('.yc-picker-time-panel-cell').length).toBe(24)
    expect(columns[1]?.querySelectorAll('.yc-picker-time-panel-cell').length).toBe(60)

    await wrapper.setProps({ open: false })
    await nextTick()
    wrapper.unmount()
  })

  it('should render clear icon content when value exists', () => {
    const wrapper = mount(DatePicker, {
      props: {
        value: dayjs('2026-02-23'),
      },
    })

    expect(wrapper.find('.yc-picker-clear').exists()).toBe(true)
    expect(wrapper.find('.yc-picker-clear .anticon').exists()).toBe(true)
    expect(wrapper.find('.yc-picker-clear svg').exists()).toBe(true)
  })

  it('should support custom clear icon through allowClear config', () => {
    const wrapper = mount(DatePicker, {
      props: {
        value: dayjs('2026-02-23'),
        allowClear: { clearIcon: <span data-testid="custom-clear-icon">x</span> },
      },
    })

    expect(wrapper.find('.yc-picker-clear').exists()).toBe(true)
    expect(wrapper.find('[data-testid="custom-clear-icon"]').exists()).toBe(true)
  })

})
