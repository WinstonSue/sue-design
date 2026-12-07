import * as React from 'react';
import { act, fireEvent, render, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { AutoComplete, Cascader, ColorPicker, DatePicker, Dropdown, Modal, Popconfirm, Popover, Select, Tooltip, TreeSelect } from '../../index';
import { getOverlayRegistry, useOverlayLayer } from '../overlayLayer';
const options = [{ value: 'one', label: 'One' }];
const cases: [string, () => React.ReactElement, string][] = [
  ['Select', () => <Select open options={options} />, '.sue-select-dropdown'],
  ['AutoComplete', () => <AutoComplete open options={options} />, '.sue-select-dropdown'],
  ['TreeSelect', () => <TreeSelect open treeData={[{ value: 'one', title: 'One' }]} />, '.sue-select-dropdown'],
  ['Cascader', () => <Cascader open options={options} />, '.sue-cascader-dropdown'],
  ['DatePicker', () => <DatePicker open />, '.sue-picker-dropdown'],
  ['RangePicker', () => <DatePicker.RangePicker open />, '.sue-picker-dropdown'],
  ['Dropdown', () => <Dropdown open menu={{ items: [{ key: 'one', label: 'One' }] }}><button>target</button></Dropdown>, '.sue-dropdown'],
  ['Popover', () => <Popover open content="content"><button>target</button></Popover>, '.sue-popover'],
  ['Popconfirm', () => <Popconfirm open title="confirm"><button>target</button></Popconfirm>, '.sue-popconfirm'],
  ['Tooltip', () => <Tooltip open title="tooltip"><button>target</button></Tooltip>, '.sue-tooltip'],
  ['ColorPicker', () => <ColorPicker open />, '.sue-color-picker'],
];
describe('overlay hook and component ownership', () => {
  it.each(cases)('%s starts at its owner +100', async (_name, popup, selector) => {
    const view = render(<Modal open>{popup()}</Modal>);
    await waitFor(() => expect(Number(document.querySelector<HTMLElement>(selector)?.style.zIndex)).toBe(2100));
    expect(document.querySelector('.sue-modal-wrap')).toHaveStyle({ zIndex: 2000 });
    view.unmount(); await act(async () => { await Promise.resolve(); });
    expect(getOverlayRegistry(document).entries.size).toBe(0);
  });
  it('does not reserve a layer for a closed or abandoned render in StrictMode', async () => {
    function Item({ open }: { open: boolean }) { useOverlayLayer({ open }); return null; }
    const view = render(<React.StrictMode><Item open={false} /></React.StrictMode>);
    expect(getOverlayRegistry(document).entries.size).toBe(0);
    view.rerender(<React.StrictMode><Item open /></React.StrictMode>);
    expect(getOverlayRegistry(document).entries.size).toBe(1);
    expect([...getOverlayRegistry(document).entries.values()][0].value).toBe(1100);
    view.unmount(); await act(async () => { await Promise.resolve(); });
    expect(getOverlayRegistry(document).entries.size).toBe(0);
  });
  it('static confirm participates as a regular scope and releases on destroy', async () => {
    const instance = Modal.confirm({ title: 'confirm', content: <Select open options={options} /> });
    await waitFor(() => expect(document.querySelector('.sue-modal-wrap')).toHaveStyle({ zIndex: 2000 }));
    expect(document.querySelector('.sue-select-dropdown')).toHaveStyle({ zIndex: 2100 });
    instance.destroy();
    await waitFor(() => expect(document.querySelector('.sue-modal')).toHaveClass('sue-zoom-leave-active'));
    fireEvent.animationEnd(document.querySelector('.sue-modal')!);
    await waitFor(() => expect(document.querySelector('.sue-modal-wrap')).toBeNull());
  });
});
