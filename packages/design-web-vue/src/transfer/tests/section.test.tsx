import type { KeyWiseTransferItem, TransferListBodyProps, TransferListProps } from '..'
import { describe, expect, it, vi } from 'vitest'
import Section from '../Section'
import { mount } from '/@tests/utils'

const noop = vi.fn()

const listCommonProps: TransferListProps<KeyWiseTransferItem> = {
  prefixCls: 'sue-transfer',
  classes: {},
  styles: {},
  titleText: 'source',
  dataSource: [
    { key: 'a', title: 'a' },
    { key: 'b', title: 'b' },
    { key: 'c', title: 'c', disabled: true },
  ],
  filterOption: undefined,
  checkedKeys: ['a'],
  handleFilter: noop,
  onItemSelect: noop,
  onItemSelectAll: noop,
  handleClear: noop,
  render: item => item.title,
  showSearch: false,
  onScroll: noop,
  disabled: false,
  direction: 'left',
  showSelectAll: true,
  selectAllLabel: undefined,
  pagination: false,
  notFoundContent: 'Not Found',
  searchPlaceholder: 'Search here',
  itemUnit: 'item',
  itemsUnit: 'items',
  remove: 'Remove',
  selectAll: 'Select all data',
  deselectAll: 'Deselect all data',
  selectCurrent: 'Select current page',
  selectInvert: 'Invert current page',
  removeAll: 'Remove all data',
  removeCurrent: 'Remove current page',
}

const listProps = {
  ...listCommonProps,
  dataSource: undefined as unknown as KeyWiseTransferItem[],
}

const emptyListProps: TransferListProps<KeyWiseTransferItem> = {
  ...listCommonProps,
  dataSource: [],
}

describe('transfer.Section', () => {
  it('should render correctly', () => {
    const wrapper = mount(Section, {
      props: listCommonProps,
    })

    expect(wrapper.element).toMatchSnapshot()
  })

  it('should check top Checkbox while all available items are checked', () => {
    const wrapper = mount(Section, {
      props: {
        ...listCommonProps,
        checkedKeys: ['a', 'b'],
      },
    })

    const checkbox = wrapper.find<HTMLInputElement>('.sue-transfer-list-header input[type="checkbox"]')
    expect(checkbox.element.checked).toBeTruthy()
  })

  it('should render correctly when dataSource is not exists', () => {
    expect(() => {
      mount(Section, {
        props: listProps,
      })
    }).not.toThrow()
  })

  it('checkbox should disabled when dataSource is empty', () => {
    const wrapper = mount(Section, {
      props: emptyListProps,
    })

    expect(wrapper.find('label.sue-checkbox-wrapper').classes()).toContain('sue-checkbox-wrapper-disabled')
    expect(wrapper.find('span.sue-checkbox').classes()).toContain('sue-checkbox-disabled')
  })

  it('checkbox should not disabled when dataSource not is empty', () => {
    const wrapper = mount(Section, {
      props: listCommonProps,
    })

    expect(wrapper.find('label.sue-checkbox-wrapper').classes()).not.toContain('sue-checkbox-wrapper-disabled')
    expect(wrapper.find('span.sue-checkbox').classes()).not.toContain('sue-checkbox-disabled')
  })

  it('should disabled all select checkbox when each item of dataSource is disabled', () => {
    const allDisabledListProps: TransferListProps<KeyWiseTransferItem> = {
      ...listCommonProps,
      dataSource: listCommonProps.dataSource.map(item => ({ ...item, disabled: true })),
    }

    const wrapper = mount(Section, {
      props: allDisabledListProps,
    })

    expect(wrapper.find('label.sue-checkbox-wrapper').classes()).toContain('sue-checkbox-wrapper-disabled')
    expect(wrapper.find('span.sue-checkbox').classes()).toContain('sue-checkbox-disabled')
  })

  it('support custom dropdown Icon', () => {
    const wrapper = mount(Section, {
      props: {
        ...listCommonProps,
        selectionsIcon: <span class="test-dropdown-icon">test</span>,
      },
    })

    expect(
      wrapper.find('.sue-transfer-section .sue-transfer-list-header .test-dropdown-icon').exists(),
    ).toBeTruthy()
  })

  it('onItemSelect should be called correctly', async () => {
    const onItemSelect = vi.fn()

    const wrapper = mount(Section, {
      props: {
        ...listCommonProps,
        onItemSelect,
        renderList: (props: TransferListBodyProps<KeyWiseTransferItem>) => (
          <div
            class="custom-list-body"
            onClick={(e) => {
              props.onItemSelect('a', false, e as unknown as MouseEvent)
            }}
          >
            custom list body
          </div>
        ),
      },
    })

    await wrapper.find('.custom-list-body').trigger('click')

    expect(onItemSelect).toHaveBeenCalledWith('a', false)
  })

  it('falls back to built-in list when renderList returns empty', () => {
    const wrapper = mount(Section, {
      props: {
        ...listCommonProps,
        renderList: () => [],
      },
    })

    expect(wrapper.find('.sue-transfer-list-body-customize-wrapper').exists()).toBe(false)
    expect(wrapper.find('ul.sue-transfer-list-content').exists()).toBe(true)
  })

  it('should fallback to empty string text when render result is non-text', async () => {
    const handleFilter = vi.fn()
    const wrapper = mount(Section, {
      props: {
        ...listCommonProps,
        dataSource: [{ key: {} as unknown } as KeyWiseTransferItem],
        showSearch: true,
        handleFilter: handleFilter(),
        handleClear: vi.fn(),
      },
    })

    await wrapper.find('.sue-transfer-list-search input').trigger('click')

    expect(handleFilter).toHaveBeenCalled()
    expect(wrapper.find('.sue-transfer-list-body-not-found')).toBeTruthy()
  })
})
