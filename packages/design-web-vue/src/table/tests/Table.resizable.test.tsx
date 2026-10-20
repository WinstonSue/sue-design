import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, markRaw, nextTick, ref } from 'vue'
import Table from '..'
import ConfigProvider from '../../config-provider'
import { flushPromises, mount } from '/@tests/utils'

const data = [
  { key: '1', name: 'John', age: 32, address: 'New York' },
  { key: '2', name: 'Jim', age: 42, address: 'London' },
  { key: '3', name: 'Joe', age: 22, address: 'Sidney' },
]

function readColumnWidths(wrapper: ReturnType<typeof mount>) {
  const group = [
    '.sue-table-body colgroup',
    '.sue-table-header colgroup',
    '.sue-table-content colgroup',
    'colgroup',
  ].map(selector => wrapper.find(selector)).find(node => node.exists())
  if (!group) {
    return []
  }
  return group.findAll('col').filter(col => !col.attributes('class')?.includes('scrollbar') && (col.attributes('data-column-resize-id') || col.attributes('data-column-resize-internal') || !wrapper.find('.sue-table-column-resize-handle').exists())).map((col) => {
    const style = String(col.attributes('style') || '')
    const matched = style.match(/(?:^|;|\s)width:\s*(\d+(?:\.\d+)?)px/)
    return matched ? Number(matched[1]) : null
  })
}

async function resizeHandle(wrapper: ReturnType<typeof mount>, index: number, delta: number) {
  const handle = wrapper.findAll('.sue-table-column-resize-handle')[index]!
  const element = handle.element as HTMLElement
  element.setPointerCapture = () => {}
  element.releasePointerCapture = () => {}
  await handle.trigger('pointerdown', {
    button: 0,
    clientX: 100,
    pointerId: 1,
    pointerType: 'mouse',
  })
  document.dispatchEvent(new MouseEvent('pointermove', {
    clientX: 100 + delta,
    bubbles: true,
  }))
  document.dispatchEvent(new MouseEvent('pointerup', {
    clientX: 100 + delta,
    bubbles: true,
  }))
  await nextTick()
}

describe('table resizable columns', () => {
  afterEach(() => {
    document.body.innerHTML = ''
    document.body.style.userSelect = ''
  })

  it('does not render resize handles by default', () => {
    const wrapper = mount(Table, {
      props: {
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
        ],
        dataSource: data,
        pagination: false,
      },
    })
    expect(wrapper.find('.sue-table-column-resize-handle').exists()).toBe(false)
  })

  it('resizes one column and keeps the others unchanged', async () => {
    const onChange = vi.fn()
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        onChange,
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
          { title: 'Address', dataIndex: 'address', key: 'address', width: 160 },
        ],
        dataSource: data,
      },
    })

    expect(wrapper.findAll('.sue-table-column-resize-handle')).toHaveLength(3)
    await resizeHandle(wrapper, 0, 40)

    expect(readColumnWidths(wrapper)).toEqual([160, 80, 160])
    expect(onChange).not.toHaveBeenCalled()
  })

  it('clamps width with minWidth, maxWidth and the default minimum', async () => {
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name', width: 100, minWidth: 80, maxWidth: 150 },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 100 },
        ],
        dataSource: data,
      },
    })

    await resizeHandle(wrapper, 0, 200)
    expect(readColumnWidths(wrapper)[0]).toBe(150)

    await resizeHandle(wrapper, 0, -200)
    expect(readColumnWidths(wrapper)[0]).toBe(80)

    await resizeHandle(wrapper, 1, -500)
    expect(readColumnWidths(wrapper)[1]).toBe(40)
  })

  it('emits resize events and does not mutate incoming columns', async () => {
    const columns = [
      { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
      { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
    ]
    const snapshot = JSON.parse(JSON.stringify(columns))
    const onResizeColumn = vi.fn()
    const onResizeColumnEnd = vi.fn()
    const wrapper = mount(Table, {
      props: {
        columns,
        dataSource: data,
        pagination: false,
        resizableColumns: true,
        onResizeColumn,
        onResizeColumnEnd,
      },
    })

    await resizeHandle(wrapper, 0, 30)

    expect(columns).toEqual(snapshot)
    expect(onResizeColumn).toHaveBeenCalled()
    expect(onResizeColumn.mock.calls.at(-1)?.[0]).toBe(150)
    expect(onResizeColumn.mock.calls.at(-1)?.[1]).toMatchObject({ key: 'name', dataIndex: 'name', width: 120 })
    expect(onResizeColumnEnd).toHaveBeenCalledTimes(1)
    expect(onResizeColumnEnd.mock.calls[0]?.[0]).toBe(150)
    expect(onResizeColumnEnd.mock.calls[0]?.[1]).toBe(columns[0])
  })

  it('adopts an external width change and keeps state when the same config is recreated', async () => {
    const columns = ref([
      { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
      { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
    ])
    const wrapper = mount({
      setup() {
        return () => (
          <Table
            resizableColumns
            pagination={false}
            columns={columns.value}
            dataSource={data}
          />
        )
      },
    })

    await resizeHandle(wrapper, 0, 40)
    expect(readColumnWidths(wrapper)[0]).toBe(160)

    columns.value = columns.value.map(column => ({ ...column }))
    await nextTick()
    expect(readColumnWidths(wrapper)[0]).toBe(160)

    columns.value = columns.value.map(column => (
      column.key === 'name' ? { ...column, width: 220 } : column
    ))
    await nextTick()
    expect(readColumnWidths(wrapper)[0]).toBe(220)
    expect(readColumnWidths(wrapper)[1]).toBe(80)
  })

  it('keeps widths across sort, pagination, reorder and hide', async () => {
    const columns = ref<any[]>([
      { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
      {
        title: 'Age',
        dataIndex: 'age',
        key: 'age',
        width: 80,
        sorter: (a: any, b: any) => a.age - b.age,
      },
    ])
    const source = Array.from({ length: 12 }, (_, index) => ({
      key: String(index),
      name: `User ${index}`,
      age: index,
    }))
    const wrapper = mount({
      setup() {
        return () => (
          <Table
            resizableColumns
            columns={columns.value}
            dataSource={source}
            pagination={{ pageSize: 10 }}
          />
        )
      },
    })

    await resizeHandle(wrapper, 0, 30)
    expect(readColumnWidths(wrapper)).toEqual([150, 80])

    await wrapper.find('.sue-table-column-has-sorters').trigger('click')
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([150, 80])

    const page2 = wrapper.findAll('.sue-pagination-item').find(node => node.text() === '2')
    await page2?.trigger('click')
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([150, 80])

    columns.value = [columns.value[1], columns.value[0]]
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([80, 150])

    columns.value = columns.value.map(column => (
      column.key === 'name' ? { ...column, hidden: true } : column
    ))
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([80])

    columns.value = columns.value.map(column => (
      column.key === 'name' ? { ...column, hidden: false } : column
    ))
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([80, 150])
  })

  it('drops state for a removed column and restores configured widths when resizing is turned off', async () => {
    const columns = ref<any[]>([
      { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
      { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
    ])
    const enabled = ref(true)
    const wrapper = mount({
      setup() {
        return () => (
          <Table
            resizableColumns={enabled.value}
            pagination={false}
            columns={columns.value}
            dataSource={data}
          />
        )
      },
    })

    await resizeHandle(wrapper, 0, 40)
    columns.value = [columns.value[1]]
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([80])

    columns.value = [
      { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
      { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
    ]
    await nextTick()
    expect(readColumnWidths(wrapper)[0]).toBe(120)

    await resizeHandle(wrapper, 1, 20)
    expect(readColumnWidths(wrapper)[1]).toBe(100)
    enabled.value = false
    await nextTick()
    expect(wrapper.find('.sue-table-column-resize-handle').exists()).toBe(false)
    expect(readColumnWidths(wrapper)).toEqual([120, 80])
  })

  it('uses position identity when a column has no key or dataIndex', async () => {
    const columns = ref([
      { title: 'A', width: 100 },
      { title: 'B', width: 100 },
    ])
    const wrapper = mount({
      setup() {
        return () => <Table resizableColumns pagination={false} columns={columns.value} dataSource={data} />
      },
    })

    await resizeHandle(wrapper, 0, 20)
    await resizeHandle(wrapper, 1, 40)
    expect(readColumnWidths(wrapper)).toEqual([120, 140])
    columns.value = [
      { title: 'B', width: 100 },
      { title: 'A', width: 100 },
    ]
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([120, 140])
  })

  it('keeps sorting, filtering and custom header behavior', async () => {
    const onChange = vi.fn()
    const HeaderCell = markRaw(defineComponent({
      inheritAttrs: false,
      setup(_, { attrs, slots }) {
        return () => h('th', attrs, slots.default?.())
      },
    }))
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        onChange,
        components: { header: { cell: HeaderCell } },
        columns: [
          {
            title: 'Name',
            dataIndex: 'name',
            key: 'name',
            width: 140,
            filters: [{ text: 'John', value: 'John' }],
            onFilter: (value: any, record: any) => record.name === value,
          },
          {
            title: 'Age',
            dataIndex: 'age',
            key: 'age',
            width: 100,
            sorter: (a: any, b: any) => a.age - b.age,
          },
        ],
        dataSource: data,
      },
      slots: {
        headerCell: ({ column }: any) => h('em', { class: 'custom-head' }, column.title),
      },
    })

    expect(wrapper.findAll('.custom-head')).toHaveLength(2)
    expect(wrapper.find('.sue-table-filter-trigger').exists()).toBe(true)
    expect(wrapper.findAll('.sue-table-column-resize-handle')).toHaveLength(2)

    await wrapper.find('.sue-table-column-resize-handle').trigger('click')
    expect(onChange).not.toHaveBeenCalled()

    await wrapper.find('.sue-table-column-has-sorters').trigger('click')
    await nextTick()
    expect(onChange).toHaveBeenCalled()
    expect(readColumnWidths(wrapper)).toEqual([140, 100])
  })

  it('skips selection, expand, grouped and non-resizable columns', () => {
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        rowSelection: {},
        expandable: { expandedRowRender: () => 'detail' },
        columns: [
          {
            title: 'Group',
            key: 'group',
            children: [
              { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
              { title: 'Age', dataIndex: 'age', key: 'age', width: 80, resizable: false },
            ],
          },
          { title: 'Address', dataIndex: 'address', key: 'address', width: 160, colSpan: 2 },
        ],
        dataSource: data,
      },
    })

    const handles = wrapper.findAll('.sue-table-column-resize-handle')
    expect(handles).toHaveLength(1)
    expect(wrapper.find('.sue-table-selection-column .sue-table-column-resize-handle').exists()).toBe(false)
    expect(wrapper.find('.sue-table-row-expand-icon-cell .sue-table-column-resize-handle').exists()).toBe(false)
    const groupHeader = wrapper.findAll('thead th').find(cell => cell.text().includes('Group'))
    expect(groupHeader?.find('.sue-table-column-resize-handle').exists()).toBe(false)
  })

  it('shares fixed column layout and supports rtl plus keyboard resizing', async () => {
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        direction: 'rtl',
        scroll: { x: 480 },
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name', width: 160, fixed: 'start' },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 120 },
          { title: 'Address', dataIndex: 'address', key: 'address', width: 200, fixed: 'end' },
        ],
        dataSource: data,
      },
    })

    expect(wrapper.find('.sue-table-cell-fix-start').exists()).toBe(true)
    await resizeHandle(wrapper, 0, 30)
    expect(readColumnWidths(wrapper)).toEqual([130, 120, 200])

    const handle = wrapper.findAll('.sue-table-column-resize-handle')[1]!
    expect(handle.attributes('role')).toBe('separator')
    expect(handle.attributes('aria-valuenow')).toBe('120')
    await handle.trigger('keydown', { key: 'ArrowRight' })
    await nextTick()
    expect(readColumnWidths(wrapper)[1]).toBe(110)

    await handle.trigger('keydown', { key: 'ArrowLeft', shiftKey: true })
    await nextTick()
    expect(readColumnWidths(wrapper)[1]).toBe(160)
  })

  it('keeps virtual column widths while resizing one column', async () => {
    const records = Array.from({ length: 20 }, (_, index) => ({
      key: String(index),
      name: `User ${index}`,
      age: index,
    }))
    const wrapper = mount(Table, {
      props: {
        virtual: true,
        resizableColumns: true,
        pagination: false,
        scroll: { x: 400, y: 240 },
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name', width: 180 },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 120 },
        ],
        dataSource: records,
      },
    })

    expect(wrapper.find('.sue-table-virtual').exists()).toBe(true)
    await resizeHandle(wrapper, 0, 50)
    expect(readColumnWidths(wrapper)).toEqual([290, 160])
  })

  it('cleans drag listeners when unmounted during resizing', async () => {
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name', width: 120 },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 80 },
        ],
        dataSource: data,
      },
    })
    const handle = wrapper.find('.sue-table-column-resize-handle')
    const element = handle.element as HTMLElement
    element.setPointerCapture = () => {}
    element.releasePointerCapture = () => {}
    await handle.trigger('pointerdown', {
      button: 0,
      clientX: 20,
      pointerId: 7,
      pointerType: 'mouse',
    })
    wrapper.unmount()
    expect(() => {
      document.dispatchEvent(new MouseEvent('pointermove', { clientX: 80, bubbles: true }))
      document.dispatchEvent(new MouseEvent('pointerup', { clientX: 80, bubbles: true }))
    }).not.toThrow()
  })

  it('measures columns without a numeric width and disables a single column', async () => {
    const wrapper = mount(Table, {
      props: {
        resizableColumns: true,
        pagination: false,
        columns: [
          { title: 'Name', dataIndex: 'name', key: 'name' },
          { title: 'Age', dataIndex: 'age', key: 'age', width: 90, resizable: false },
        ],
        dataSource: data,
      },
    })

    expect(wrapper.findAll('.sue-table-column-resize-handle')).toHaveLength(1)
    const header = wrapper.find('thead th')
    Object.defineProperty(header.element, 'offsetWidth', { configurable: true, value: 140 })
    await resizeHandle(wrapper, 0, 20)
    expect(readColumnWidths(wrapper)[0]).toBe(160)
    expect(readColumnWidths(wrapper)[1]).toBe(90)
  })

  it('renders resize handles inside an rtl config provider without replacing header cells', () => {
    const wrapper = mount(() => (
      <ConfigProvider direction="rtl">
        <Table
          resizableColumns
          pagination={false}
          columns={[{ title: 'Name', dataIndex: 'name', key: 'name', width: 120 }]}
          dataSource={data}
        />
      </ConfigProvider>
    ))
    expect(wrapper.find('.sue-table-rtl, .sue-table-wrapper-rtl').exists()).toBe(true)
    expect(wrapper.find('.sue-table-column-resize-handle').exists()).toBe(true)
    expect(wrapper.find('thead th').text()).toContain('Name')
  })
})


describe('column resize measurement and cancellation', () => {
  it('freezes all visible pixel widths, including percentage, disabled and merged columns', async () => {
    const wrapper = mount(Table, { props: {
      resizableColumns: true, pagination: false, dataSource: data,
      columns: [
        { key: 'name', title: 'Name', width: '25%', dataIndex: 'name' },
        { key: 'age', title: 'Age', dataIndex: 'age', resizable: false },
        { key: 'address', title: 'Address', dataIndex: 'address', colSpan: 2 },
      ],
    } })
    const pixels = [130, 70, 210]
    wrapper.findAll('colgroup col').forEach((col, index) => {
      Object.defineProperty(col.element, 'offsetWidth', { configurable: true, value: pixels[index] })
    })
    Object.defineProperty(wrapper.find('thead th').element, 'offsetWidth', { configurable: true, value: 130 })
    await resizeHandle(wrapper, 0, 25)
    expect(readColumnWidths(wrapper)).toEqual([155, 70, 210])
    expect(wrapper.find('table').attributes('style')).toContain('width: 435px')
    expect(wrapper.find('table').attributes('style')).toContain('table-layout: fixed')
    wrapper.unmount()
  })

  it('uses effective onHeaderCell spans and preserves header props', () => {
    const wrapper = mount(Table, { props: {
      resizableColumns: true, pagination: false, dataSource: data,
      columns: [
        { key: 'name', title: 'Name', onHeaderCell: () => ({ colSpan: 2, 'data-custom': 'merged' }) },
        { key: 'age', title: 'Age', onHeaderCell: () => ({ colSpan: 0 }) },
      ],
    } })
    expect(wrapper.findAll('.sue-table-column-resize-handle')).toHaveLength(0)
    expect(wrapper.find('thead th').attributes('data-custom')).toBe('merged')
    wrapper.unmount()
  })

  it('isolates key, dataIndex arrays, and fallback position identities', async () => {
    const wrapper = mount(Table, { props: {
      resizableColumns: true, pagination: false, dataSource: data,
      columns: [
        { key: '0', title: 'Key', width: 100 },
        { dataIndex: ['a', 'b'], title: 'Array', width: 100 },
        { dataIndex: 'a.b', title: 'String', width: 100 },
        { title: 'Position', width: 100 },
      ],
    } })
    await resizeHandle(wrapper, 1, 20)
    expect(readColumnWidths(wrapper)).toEqual([100, 120, 100, 100])
    await resizeHandle(wrapper, 0, 30)
    expect(readColumnWidths(wrapper)).toEqual([130, 120, 100, 100])
    wrapper.unmount()
  })

  it('ignores other pointers and cancels without a completion event', async () => {
    const onResizeColumnEnd = vi.fn()
    const wrapper = mount(Table, { props: {
      resizableColumns: true, pagination: false, dataSource: data, onResizeColumnEnd,
      columns: [{ key: 'name', title: 'Name', width: 100 }],
    } })
    document.body.style.userSelect = 'text'
    const handle = wrapper.find('.sue-table-column-resize-handle')
    await handle.trigger('pointerdown', { pointerId: 7, pointerType: 'touch', clientX: 100 })
    const dispatch = (type: string, id: number, x: number) => {
      const event = new MouseEvent(type, { clientX: x })
      Object.defineProperty(event, 'pointerId', { value: id })
      document.dispatchEvent(event)
    }
    dispatch('pointermove', 8, 200)
    dispatch('pointerup', 8, 200)
    dispatch('pointermove', 7, 125)
    dispatch('pointercancel', 7, 125)
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([125])
    expect(onResizeColumnEnd).not.toHaveBeenCalled()
    expect(document.body.style.userSelect).toBe('text')
    dispatch('pointermove', 7, 250)
    await nextTick()
    expect(readColumnWidths(wrapper)).toEqual([125])
    wrapper.unmount()
    document.body.style.userSelect = ''
  })

  it('cleans up when disabled or unmounted and does not emit completion', async () => {
    const onResizeColumnEnd = vi.fn()
    const wrapper = mount(Table, { props: {
      resizableColumns: true, pagination: false, dataSource: data, onResizeColumnEnd,
      columns: [{ key: 'name', title: 'Name', width: 100 }],
    } })
    await wrapper.find('.sue-table-column-resize-handle').trigger('pointerdown', { pointerId: 1, pointerType: 'mouse', button: 0, clientX: 100 })
    await wrapper.setProps({ resizableColumns: false })
    expect(document.body.style.userSelect).toBe('')
    await wrapper.setProps({ resizableColumns: true })
    expect(readColumnWidths(wrapper)).toEqual([100])
    await wrapper.find('.sue-table-column-resize-handle').trigger('pointerdown', { pointerId: 2, pointerType: 'mouse', button: 0, clientX: 100 })
    wrapper.unmount()
    expect(document.body.style.userSelect).toBe('')
    expect(onResizeColumnEnd).not.toHaveBeenCalled()
  })
})


describe('external pixel reinitialization', () => {
  it('resolves changed percentage widths and measures newly added columns independently', async () => {
    const wrapper = mount(Table, { props: {
      resizableColumns: true, pagination: false, dataSource: data,
      columns: [{ key: 'name', title: 'Name', width: 120 }, { key: 'age', title: 'Age', width: 80 }],
    } })
    await resizeHandle(wrapper, 0, 40)
    Object.defineProperty(wrapper.find('table').element, 'offsetWidth', { configurable: true, value: 240 })
    await wrapper.setProps({ columns: [{ key: 'name', title: 'Name', width: '50%' }, { key: 'age', title: 'Age', width: 80 }] })
    expect(readColumnWidths(wrapper)).toEqual([120, 80])
    const measure = vi.spyOn(HTMLTableColElement.prototype, 'offsetWidth', 'get').mockImplementation(function (this: HTMLTableColElement) {
      return this.dataset.columnResizeId?.includes('new') ? 70 : 0
    })
    await wrapper.setProps({ columns: [{ key: 'name', title: 'Name', width: '50%' }, { key: 'age', title: 'Age', width: 80 }, { key: 'new', title: 'New' }] })
    await nextTick()
    await flushPromises()
    expect(readColumnWidths(wrapper)).toEqual([120, 80, 70])
    measure.mockRestore()
    wrapper.unmount()
  })
})


it('keeps Enter and Space on the resize handle from sorting the header', async () => {
  const onChange = vi.fn()
  const wrapper = mount(Table, { props: {
    resizableColumns: true, pagination: false, dataSource: data, onChange,
    columns: [{ key: 'name', dataIndex: 'name', title: 'Name', width: 120, sorter: true }],
  } })
  const handle = wrapper.find('.sue-table-column-resize-handle')
  await handle.trigger('keydown', { key: 'Enter', keyCode: 13 })
  await handle.trigger('keydown', { key: ' ', keyCode: 32 })
  expect(onChange).not.toHaveBeenCalled()
  expect(readColumnWidths(wrapper)).toEqual([120])
  wrapper.unmount()
})
