import React from 'react';
import type { TriggerProps, TriggerRef } from '@rc-component/trigger';
import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';

import ConfigProvider from '..';
import { fireEvent, getByRole, render } from '../../../tests/utils';
import Cascader from '../../cascader';
import Popconfirm from '../../popconfirm';
import Popover from '../../popover';
import Select from '../../select';
import Tooltip from '../../tooltip';
import TreeSelect from '../../tree-select';

dayjs.extend(customParseFormat);

vi.mock('@rc-component/util/lib/Portal');

function triggerProps(): TriggerProps {
  return (global as any).triggerProps;
}

vi.mock('@rc-component/trigger', async () => {
  const R: typeof React = await vi.importActual<any>('react');
  const Trigger = (await vi.importActual<any>('@rc-component/trigger')).default;
  const MockTrigger = R.forwardRef<TriggerRef, TriggerProps>((props, ref) => {
    (global as any).triggerProps = props;
    return <Trigger {...props} ref={ref} />;
  });
  return { default: MockTrigger };
});

describe('ConfigProvider.Popup', () => {
  beforeEach(() => {
    (global as any).triggerProps = null;
  });

  const selectLikeNodes = (
    <>
      <Select open options={Array.from({ length: 20 }, (_, i) => ({ value: i, label: i }))} />
      <TreeSelect open treeData={Array.from({ length: 20 }, (_, i) => ({ value: i, title: i }))} />
      <Cascader open options={Array.from({ length: 20 }, (_, i) => ({ value: i, label: i }))} />
    </>
  );

  it('disable virtual if is false', () => {
    const { container } = render(
      <ConfigProvider virtual={false}>{selectLikeNodes}</ConfigProvider>,
    );

    expect(container).toMatchSnapshot();
  });

  it('disable virtual if popupMatchSelectWidth is false', () => {
    const { container } = render(
      <ConfigProvider popupMatchSelectWidth={false}>{selectLikeNodes}</ConfigProvider>,
    );

    expect(container).toMatchSnapshot();
  });

  describe('config popupOverflow', () => {
    it('Select', () => {
      render(
        <ConfigProvider popupOverflow="scroll">
          <Select open />
        </ConfigProvider>,
      );

      expect(triggerProps().builtinPlacements!.topLeft!.htmlRegion).toBe('scroll');
    });

    it('TreeSelect', () => {
      render(
        <ConfigProvider popupOverflow="scroll">
          <TreeSelect open />
        </ConfigProvider>,
      );

      expect(triggerProps().builtinPlacements!.topLeft!.htmlRegion).toBe('scroll');
    });

    it('Cascader', () => {
      render(
        <ConfigProvider popupOverflow="scroll">
          <Cascader open />
        </ConfigProvider>,
      );

      expect(triggerProps().builtinPlacements!.topLeft!.htmlRegion).toBe('scroll');
    });
  });

  describe('config trigger', () => {
    it('Overlay components (Popover/Popconfirm/Tooltip) should support trigger config', () => {
      const { container, baseElement } = render(
        <ConfigProvider
          popover={{ trigger: ['contextMenu'] }}
          popconfirm={{ trigger: ['contextMenu'] }}
          tooltip={{ trigger: ['contextMenu'] }}
        >
          <Popover content="content">
            <button type="button">popover</button>
          </Popover>
          <Popconfirm title="title">
            <button type="button">popconfirm</button>
          </Popconfirm>
          <Tooltip title="title">
            <button type="button">tooltip</button>
          </Tooltip>
        </ConfigProvider>,
      );

      fireEvent.contextMenu(getByRole(container, 'button', { name: 'popover' }));
      expect(baseElement.querySelector('.sue-popover')).toBeTruthy();

      fireEvent.contextMenu(getByRole(container, 'button', { name: 'popconfirm' }));
      expect(baseElement.querySelector('.sue-popconfirm')).toBeTruthy();

      fireEvent.contextMenu(getByRole(container, 'button', { name: 'tooltip' }));
      expect(baseElement.querySelector('.sue-tooltip')).toBeTruthy();
    });
  });
});
