import React from 'react';

import Space from '..';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { render } from '../../../tests/utils';
import AutoComplete from '../../auto-complete';
import Button from '../../button';
import Cascader from '../../cascader';
import ConfigProvider from '../../config-provider';
import DatePicker from '../../date-picker';
import Drawer from '../../drawer';
import Dropdown from '../../dropdown';
import DropdownButton from '../../dropdown/dropdown-button';
import Input from '../../input';
import InputNumber from '../../input-number';
import Modal from '../../modal';
import Select from '../../select';
import TimePicker from '../../time-picker';
import Tooltip from '../../tooltip';
import TreeSelect from '../../tree-select';

describe('Space.Compact', () => {
  mountTest(Space.Compact);
  mountTest(() => (
    <Space.Compact>
      <Button type="primary">Submit</Button>
    </Space.Compact>
  ));

  rtlTest(Space.Compact);
  rtlTest(() => (
    <Space.Compact>
      <Button type="primary">Submit</Button>
    </Space.Compact>
  ));

  it('should render width empty children', () => {
    const { container } = render(<Space.Compact />);

    expect(container.children.length).toBe(0);
  });

  it('block className', () => {
    const { container } = render(
      <Space.Compact block>
        <Input defaultValue="" />
        <Button type="primary">Submit</Button>
      </Space.Compact>,
    );
    expect(container.querySelector('.sue-space-compact')).toHaveClass('sue-space-compact-block');
  });

  it('compact-item className', () => {
    const { container } = render(
      <Space.Compact>
        <Input className="test-input" />
        <Input.Search className="test-input-search" />
        <Button className="test-button">Submit</Button>
      </Space.Compact>,
    );
    expect(container.querySelector('.test-input')).toHaveClass('sue-input-compact-first-item');
    expect(container.querySelector('.test-input-search')).toHaveClass('sue-space-compact');
    expect(container.querySelector('.test-input-search input')).toHaveClass(
      'sue-input-compact-item',
    );
    expect(container.querySelector('.test-button')).toHaveClass('sue-btn-compact-last-item');
  });

  [
    {
      name: 'Button',
      component: Button,
      targetCls: 'sue-btn',
      expectClsPrefix: 'sue-btn',
    },
    {
      name: 'AutoComplete',
      component: AutoComplete,
      targetCls: 'sue-select',
      expectClsPrefix: 'sue-select',
    },
    {
      name: 'Cascader',
      component: Cascader,
      targetCls: 'sue-cascader',
      expectClsPrefix: 'sue-select',
    },
    {
      name: 'DatePicker',
      component: DatePicker,
      targetCls: 'sue-picker',
      expectClsPrefix: 'sue-picker',
    },
    {
      name: 'Input',
      component: Input,
      targetCls: 'sue-input',
      expectClsPrefix: 'sue-input',
    },
    {
      name: 'Select',
      component: Select,
      targetCls: 'sue-select',
      expectClsPrefix: 'sue-select',
    },
    {
      name: 'TimePicker',
      component: TimePicker,
      targetCls: 'sue-picker',
      expectClsPrefix: 'sue-picker',
    },
    {
      name: 'TreeSelect',
      component: TreeSelect,
      targetCls: 'sue-select',
      expectClsPrefix: 'sue-select',
    },
  ].forEach(({ component, name, targetCls, expectClsPrefix }) => {
    it(`compact-item for ${name}`, () => {
      const { container } = render(
        <Space.Compact>{React.createElement(component as any)}</Space.Compact>,
      );
      expect(container.querySelectorAll(`.${targetCls}`).length).toBe(1);
      ['compact-item', 'compact-first-item', 'compact-last-item'].forEach((suffix) => {
        expect(container.querySelector(`.${targetCls}`)).toHaveClass(
          [expectClsPrefix, suffix].join('-'),
        );
      });
    });
  });

  it('compact-item for Input.Search', () => {
    const { container } = render(
      <Space.Compact>
        <Input.Search />
      </Space.Compact>,
    );
    expect(container.querySelector('.sue-input-search')).toBeTruthy();
    expect(container.querySelector(`.sue-input-search`)).toHaveClass('sue-space-compact');
  });

  it('size', () => {
    const { container } = render(
      <Space.Compact size="small">
        <Input defaultValue="" />
        <Button type="primary">Submit</Button>
      </Space.Compact>,
    );
    expect(container.querySelector('.sue-input')).toHaveClass('sue-input-sm');
    expect(container.querySelector('.sue-btn')).toHaveClass('sue-btn-sm');
  });

  it('component size has a higher priority than Compact', () => {
    const { container } = render(
      <Space.Compact size="medium">
        <Input size="small" />
        <Select size="small" />
        <Button size="small">Submit</Button>
        <InputNumber size="small" />
        <DatePicker size="small" />
        <DatePicker.RangePicker size="small" />
        <Cascader size="small" />
        <TreeSelect size="small" />
        <Input.Search size="small" />
      </Space.Compact>,
    );
    expect(container.querySelector('.sue-input')).toHaveClass('sue-input-sm');
    expect(container.querySelector('.sue-select')).toHaveClass('sue-select-sm');
    expect(container.querySelector('.sue-btn')).toHaveClass('sue-btn-sm');
    expect(container.querySelector('.sue-input-number')).toHaveClass('sue-input-number-sm');
    expect(container.querySelector('.sue-picker')).toHaveClass('sue-picker-small');
    expect(container.querySelector('.sue-picker-range')).toHaveClass('sue-picker-small');
    expect(container.querySelector('.sue-cascader')).toHaveClass('sue-select-sm');
    expect(container.querySelector('.sue-tree-select')).toHaveClass('sue-select-sm');
    expect(container.querySelector('.sue-input-search')).toHaveClass('sue-input-search-small');
  });

  it('orientation=vertical', () => {
    const { container } = render(
      <Space.Compact size="small" orientation="vertical">
        <Button type="primary">Button 1</Button>
        <Button type="primary">Button 2</Button>
        <Button type="primary">Button 3</Button>
        <Button type="primary">Button 4</Button>
      </Space.Compact>,
    );
    expect(container.querySelector('.sue-space-compact')).toHaveClass('sue-space-compact-vertical');
    expect(container.querySelector('.sue-btn')).toHaveClass('sue-btn-compact-vertical-item');

    expect(container.querySelectorAll('.sue-btn')[0]).toHaveClass(
      'sue-btn-compact-vertical-first-item',
    );

    expect(container.querySelectorAll('.sue-btn')[3]).toHaveClass(
      'sue-btn-compact-vertical-last-item',
    );
  });

  it('context for Modal', () => {
    render(
      <Space.Compact size="small">
        <Modal title="Basic Modal" open>
          <Button>normal button A</Button>
          <Input />
        </Modal>
      </Space.Compact>,
    );
    expect(
      document.body
        .querySelectorAll<HTMLElement>('.sue-modal')[0]
        .querySelector<HTMLElement>('.sue-btn'),
    ).not.toHaveClass('sue-btn-compact-item');
    expect(
      document.body
        .querySelectorAll<HTMLElement>('.sue-modal')[0]
        .querySelector<HTMLElement>('.sue-input'),
    ).not.toHaveClass('sue-input-compact-item');
  });

  it('context for Dropdown', () => {
    render(
      <Space.Compact size="small">
        <DropdownButton open menu={{ items: [{ key: '1', label: <Button>menu button</Button> }] }}>
          debug Dropdown context
        </DropdownButton>
      </Space.Compact>,
    );
    expect(document.body.querySelector('.sue-dropdown .sue-btn')).not.toHaveClass(
      'sue-btn-compact-item',
    );
  });

  it('context for Drawer', () => {
    render(
      <Space.Compact size="small">
        <Drawer title="Basic Drawer" open>
          <Button>normal button A</Button>
        </Drawer>
      </Space.Compact>,
    );
    expect(document.body.querySelector('.sue-drawer .sue-btn')).not.toHaveClass(
      'sue-btn-compact-item',
    );
  });

  it('context for Tooltip', () => {
    render(
      <Space.Compact>
        <Input placeholder="Debug Popover context" />
        <Tooltip
          open
          overlay={
            <>
              <Input placeholder="Left Border" />
              <DatePicker />
            </>
          }
          trigger={['click']}
          placement="bottom"
        >
          <Button>Settings</Button>
        </Tooltip>
      </Space.Compact>,
    );
    expect(document.body.querySelector('.sue-tooltip .sue-input')).not.toHaveClass(
      'sue-input-compact-item',
    );
    expect(document.body.querySelector('.sue-tooltip .sue-picker')).not.toHaveClass(
      'sue-picker-compact-item',
    );
  });

  it('Tooltip content supports function', () => {
    render(
      <Space.Compact>
        <Input placeholder="Debug Popover context" />
        <Tooltip
          open
          overlay={() => (
            <>
              <Input placeholder="Left Border" />
              <DatePicker />
            </>
          )}
        >
          <span>Tooltip will show on mouse enter.</span>
        </Tooltip>
      </Space.Compact>,
    );
    expect(document.body.querySelector('.sue-tooltip .sue-input')).not.toHaveClass(
      'sue-input-compact-item',
    );
    expect(document.body.querySelector('.sue-tooltip .sue-picker')).not.toHaveClass(
      'sue-picker-compact-item',
    );
  });

  it('Space.Compact should inherit the size from ConfigProvider if the componentSize is set', () => {
    const { container } = render(
      <ConfigProvider componentSize="large">
        <Space.Compact>
          <Select placeholder="Select" />
        </Space.Compact>
      </ConfigProvider>,
    );

    expect(container.querySelectorAll('.sue-select-lg')).toHaveLength(1);
  });

  it('The size property of Space.Compact should have an higher priority over the componentSize property of ConfigProvider', () => {
    const { container } = render(
      <ConfigProvider componentSize="large">
        <Space.Compact size="small">
          <Select placeholder="Select" />
        </Space.Compact>
      </ConfigProvider>,
    );

    expect(container.querySelectorAll('.sue-select-sm')).toHaveLength(1);
  });
});
