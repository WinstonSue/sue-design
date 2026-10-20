import React from 'react';
import { beforeAll, afterAll, afterEach, describe, it, expect, vi } from 'vitest';
import { render, fireEvent, cleanup } from '@testing-library/react';
import Table from '..';
import ConfigProvider from '../../config-provider';
import type { ColumnsType as TableColumnsType } from '../interface';

const rows = Array.from({ length: 12 }, (_, index) => ({ key: index, name: `User ${index}`, age: index }));
const columns: TableColumnsType<(typeof rows)[number]> = [
  { key: 'name', title: 'Name', dataIndex: 'name', width: 120 },
  { key: 'age', title: 'Age', dataIndex: 'age', width: 80 },
];
const originalPointerEvent = window.PointerEvent;
beforeAll(() => {
  // jsdom has no PointerEvent constructor; keep pointer ids and pointer types in tests.
  class TestPointerEvent extends MouseEvent {
    pointerId: number;
    pointerType: string;
    isPrimary: boolean;
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init);
      this.pointerId = init.pointerId ?? 1;
      this.pointerType = init.pointerType ?? 'mouse';
      this.isPrimary = init.isPrimary ?? true;
    }
  }
  window.PointerEvent = TestPointerEvent as unknown as typeof PointerEvent;
});
afterAll(() => { window.PointerEvent = originalPointerEvent; });
afterEach(() => { cleanup(); document.body.style.userSelect = ''; });
const handles = (container: HTMLElement) => Array.from(container.querySelectorAll<HTMLElement>('.sue-table-column-resize-handle'));
function widths(container: HTMLElement) {
  const group = container.querySelector('.sue-table-body colgroup, .sue-table-content colgroup, .sue-table-header colgroup, colgroup')!;
  return Array.from(group.querySelectorAll<HTMLTableColElement>('col')).filter(col => !col.className.includes('scrollbar') && (!handles(container).length || col.dataset.columnResizeId || col.dataset.columnResizeInternal)).map(col => Number.parseFloat(col.style.width));
}
function drag(container: HTMLElement, index: number, delta: number, type = 'mouse') {
  const handle = handles(container)[index];
  fireEvent.pointerDown(handle, { button: 0, clientX: 100, pointerId: 7, pointerType: type });
  fireEvent.pointerMove(document, { clientX: 100 + delta, pointerId: 7 });
  fireEvent.pointerUp(document, { clientX: 100 + delta, pointerId: 7 });
}

describe('Table built-in column resizing', () => {
  it('is disabled by default', () => {
    const { container } = render(<Table columns={columns} dataSource={rows} />);
    expect(handles(container)).toHaveLength(0);
  });

  it('changes only the target, emits original business columns and leaves inputs unchanged', () => {
    const onResizeColumn = vi.fn();
    const onResizeColumnEnd = vi.fn();
    const onChange = vi.fn();
    const source = columns.map(column => Object.freeze({ ...column }));
    Object.freeze(source);
    const { container } = render(<Table resizableColumns columns={source} dataSource={rows} pagination={false} onResizeColumn={onResizeColumn} onResizeColumnEnd={onResizeColumnEnd} onChange={onChange} />);
    drag(container, 0, 35);
    expect(widths(container)).toEqual([155, 80]);
    expect(onResizeColumn).toHaveBeenLastCalledWith(155, source[0]);
    expect(onResizeColumnEnd).toHaveBeenCalledTimes(1);
    expect(onResizeColumnEnd).toHaveBeenCalledWith(155, source[0]);
    expect(onChange).not.toHaveBeenCalled();
    expect(source[0].width).toBe(120);
    expect(container.querySelector('table')?.style.width).toBe('235px');
    expect(container.querySelector('table')?.style.minWidth).toBe('235px');
  });

  it('respects limits, the default minimum and column disabling', () => {
    const { container } = render(<Table resizableColumns columns={[
      { ...columns[0], minWidth: 90, maxWidth: 150 }, columns[1], { title: 'Disabled', key: 'disabled', width: 100, resizable: false },
    ]} dataSource={rows} pagination={false} />);
    expect(handles(container)).toHaveLength(2);
    drag(container, 0, 500);
    expect(widths(container)).toEqual([150, 80, 100]);
    drag(container, 0, -500);
    drag(container, 1, -500);
    expect(widths(container)).toEqual([90, 40, 100]);
  });

  it('retains recreated configurations, overrides only external width changes and restores on disable', () => {
    const view = render(<Table resizableColumns columns={columns} dataSource={rows} pagination={false} />);
    drag(view.container, 0, 40);
    view.rerender(<Table resizableColumns columns={columns.map(column => ({ ...column }))} dataSource={rows} pagination={false} />);
    expect(widths(view.container)).toEqual([160, 80]);
    const changed = [{ ...columns[0], width: 220 }, columns[1]];
    view.rerender(<Table resizableColumns columns={changed} dataSource={rows} pagination={false} />);
    expect(widths(view.container)).toEqual([220, 80]);
    view.rerender(<Table columns={changed} dataSource={rows} pagination={false} />);
    expect(handles(view.container)).toHaveLength(0);
    expect(widths(view.container)).toEqual([220, 80]);
    view.rerender(<Table resizableColumns columns={changed} dataSource={rows} pagination={false} />);
    drag(view.container, 1, 10);
    expect(widths(view.container)).toEqual([220, 90]);
  });

  it('preserves widths across sort, pagination, reorder and hide; removes deleted state', () => {
    const sortable = [columns[0], { ...columns[1], sorter: (a: (typeof rows)[number], b: (typeof rows)[number]) => a.age - b.age }];
    const view = render(<Table resizableColumns columns={sortable} dataSource={rows} pagination={{ pageSize: 5 }} />);
    drag(view.container, 0, 30);
    fireEvent.click(view.container.querySelector('.sue-table-column-has-sorters')!);
    fireEvent.click(view.container.querySelector('.sue-pagination-item-2')!);
    expect(widths(view.container)).toEqual([150, 80]);
    view.rerender(<Table resizableColumns columns={[sortable[1], sortable[0]]} dataSource={rows} />);
    expect(widths(view.container)).toEqual([80, 150]);
    view.rerender(<Table resizableColumns columns={[sortable[1], { ...sortable[0], hidden: true }]} dataSource={rows} />);
    expect(widths(view.container)).toEqual([80]);
    view.rerender(<Table resizableColumns columns={sortable} dataSource={rows} />);
    expect(widths(view.container)).toEqual([150, 80]);
    view.rerender(<Table resizableColumns columns={[sortable[1]]} dataSource={rows} />);
    view.rerender(<Table resizableColumns columns={[...sortable, { key: 'new', title: 'New', width: 90 }]} dataSource={rows} />);
    expect(widths(view.container)).toEqual([120, 80, 90]);
  });

  it('measures percentages, unspecified, disabled and merged columns before locking', () => {
    const { container } = render(<Table resizableColumns pagination={false} columns={[
      { title: 'Name', key: 'name', width: '25%' }, { title: 'Age', key: 'age', resizable: false }, { title: 'Merged', key: 'merged', colSpan: 2 },
    ]} dataSource={rows} />);
    container.querySelectorAll('col').forEach((col, index) => Object.defineProperty(col, 'offsetWidth', { configurable: true, value: [130, 70, 210][index] }));
    Object.defineProperty(container.querySelector('th'), 'offsetWidth', { configurable: true, value: 130 });
    drag(container, 0, 25);
    expect(widths(container)).toEqual([155, 70, 210]);
  });

  it('preserves custom headers and excludes effective merged headers and special columns', () => {
    const Header = React.forwardRef<HTMLTableCellElement, React.ThHTMLAttributes<HTMLTableCellElement>>((props, ref) => <th {...props} ref={ref} data-custom="header" />);
    const { container } = render(<Table resizableColumns pagination={false} rowSelection={{}} expandable={{ expandedRowRender: () => 'Details' }} components={{ header: { cell: Header } }} columns={[
      { title: 'Group', children: columns },
      { key: 'merged', title: <em>Merged</em>, onHeaderCell: () => ({ colSpan: 2 }) },
      { key: 'hidden', title: 'Hidden', onHeaderCell: () => ({ colSpan: 0 }) },
    ]} dataSource={rows} />);
    expect(handles(container)).toHaveLength(2);
    expect(container.querySelectorAll('[data-custom="header"]')).toHaveLength(6);
    expect(container.querySelector('.sue-table-selection-column .sue-table-column-resize-handle')).toBeNull();
    expect(container.querySelector('.sue-table-row-expand-icon-cell .sue-table-column-resize-handle')).toBeNull();
    expect(container.querySelector('em')?.textContent).toBe('Merged');
  });

  it('supports RTL, keyboard increments, focus and ARIA widths', () => {
    const { container } = render(<ConfigProvider direction="rtl"><Table resizableColumns pagination={false} columns={columns} dataSource={rows} /></ConfigProvider>);
    drag(container, 0, 20);
    expect(widths(container)).toEqual([100, 80]);
    fireEvent.keyDown(handles(container)[1], { key: 'ArrowLeft', shiftKey: true });
    expect(widths(container)).toEqual([100, 130]);
    fireEvent.keyDown(handles(container)[1], { key: 'ArrowRight' });
    expect(widths(container)).toEqual([100, 120]);
    expect(handles(container)[1].getAttribute('aria-valuenow')).toBe('120');
    expect(handles(container)[1].getAttribute('role')).toBe('separator');
    expect(document.activeElement).toBe(handles(container)[0]);
  });

  it('shares the locked layout with fixed headers and virtual bodies', () => {
    const { container } = render(<Table virtual resizableColumns pagination={false} scroll={{ x: 400, y: 240 }} columns={[{ ...columns[0], fixed: 'start' }, columns[1]]} dataSource={rows} />);
    const before = widths(container);
    drag(container, 0, 50);
    expect(widths(container)).toEqual([before[0] + 50, before[1]]);
    expect(container.querySelector('.sue-table-cell-fix-start')).not.toBeNull();
    const cells = container.querySelectorAll<HTMLElement>('.sue-table-tbody-virtual .sue-table-row .sue-table-cell');
    expect(cells[0].style.width).toBe(`${before[0] + 50}px`);
    expect(cells[1].style.width).toBe(`${before[1]}px`);
  });

  it('separates array dataIndex, string dataIndex and key identities', () => {
    const { container } = render(<Table resizableColumns pagination={false} columns={[
      { key: 'a.b', title: 'Key', width: 100 }, { dataIndex: 'a.b', title: 'String', width: 100 }, { dataIndex: ['a', 'b'], title: 'Array', width: 100 }, { title: 'Position', width: 100 },
    ]} dataSource={rows} />);
    drag(container, 2, 20);
    drag(container, 0, 30);
    expect(widths(container)).toEqual([130, 100, 120, 100]);
  });

  it('isolates pointers and cancels touch gestures without completion', () => {
    const onResizeColumnEnd = vi.fn();
    const { container } = render(<Table resizableColumns pagination={false} columns={columns} dataSource={rows} onResizeColumnEnd={onResizeColumnEnd} />);
    document.body.style.userSelect = 'text';
    fireEvent.pointerDown(handles(container)[0], { clientX: 100, pointerId: 7, pointerType: 'touch' });
    fireEvent.pointerMove(document, { clientX: 200, pointerId: 8 });
    fireEvent.pointerUp(document, { pointerId: 8 });
    fireEvent.pointerMove(document, { clientX: 130, pointerId: 7 });
    fireEvent.pointerCancel(document, { pointerId: 7 });
    expect(widths(container)).toEqual([150, 80]);
    expect(onResizeColumnEnd).not.toHaveBeenCalled();
    expect(document.body.style.userSelect).toBe('text');
    fireEvent.pointerMove(document, { clientX: 300, pointerId: 7 });
    expect(widths(container)).toEqual([150, 80]);
  });

  it('cleans listeners on disable, column removal and unmount without completion', () => {
    const onResizeColumnEnd = vi.fn();
    const view = render(<Table resizableColumns columns={columns} dataSource={rows} onResizeColumnEnd={onResizeColumnEnd} />);
    fireEvent.pointerDown(handles(view.container)[0], { clientX: 100, pointerId: 7 });
    view.rerender(<Table columns={columns} dataSource={rows} onResizeColumnEnd={onResizeColumnEnd} />);
    expect(document.body.style.userSelect).toBe('');
    view.rerender(<Table resizableColumns columns={columns} dataSource={rows} onResizeColumnEnd={onResizeColumnEnd} />);
    fireEvent.pointerDown(handles(view.container)[0], { clientX: 100, pointerId: 7 });
    view.rerender(<Table resizableColumns columns={[columns[1]]} dataSource={rows} onResizeColumnEnd={onResizeColumnEnd} />);
    expect(document.body.style.userSelect).toBe('');
    fireEvent.pointerDown(handles(view.container)[0], { clientX: 100, pointerId: 8 });
    view.unmount();
    expect(document.body.style.userSelect).toBe('');
    expect(onResizeColumnEnd).not.toHaveBeenCalled();
  });
  it('resolves externally changed percentages and measures new columns without reallocating saved widths', () => {
    const view = render(<Table resizableColumns pagination={false} columns={columns} dataSource={rows} />);
    drag(view.container, 0, 40);
    Object.defineProperty(view.container.querySelector('table'), 'offsetWidth', { configurable: true, value: 240 });
    view.rerender(<Table resizableColumns pagination={false} columns={[{ ...columns[0], width: '50%' }, columns[1]]} dataSource={rows} />);
    expect(widths(view.container)).toEqual([120, 80]);
    const measure = vi.spyOn(HTMLTableColElement.prototype, 'offsetWidth', 'get').mockImplementation(function (this: HTMLTableColElement) {
      return this.dataset.columnResizeId?.includes('new') ? 70 : 0;
    });
    view.rerender(<Table resizableColumns pagination={false} columns={[{ ...columns[0], width: '50%' }, columns[1], { key: 'new', title: 'New' }]} dataSource={rows} />);
    expect(widths(view.container)).toEqual([120, 80, 70]);
    measure.mockRestore();
  });

  it('does not resize or sort when a clamped width stays unchanged', () => {
    const onChange = vi.fn();
    const onResizeColumn = vi.fn();
    const onResizeColumnEnd = vi.fn();
    const source = [{ ...columns[0], minWidth: 120, maxWidth: 120, sorter: true }, columns[1]];
    const { container } = render(<Table resizableColumns pagination={false} columns={source} dataSource={rows} onChange={onChange} onResizeColumn={onResizeColumn} onResizeColumnEnd={onResizeColumnEnd} />);
    fireEvent.keyDown(handles(container)[0], { key: 'ArrowRight' });
    fireEvent.click(handles(container)[0]);
    fireEvent.keyDown(handles(container)[0], { key: 'Enter', keyCode: 13 });
    fireEvent.keyDown(handles(container)[0], { key: ' ', keyCode: 32 });
    expect(widths(container)).toEqual([120, 80]);
    expect(onChange).not.toHaveBeenCalled();
    expect(onResizeColumn).not.toHaveBeenCalled();
    expect(onResizeColumnEnd).toHaveBeenCalledWith(120, source[0]);
  });

});
