import React from 'react';

import Tabs from '..';
import type { TabsRef } from '..';
import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { fireEvent, render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';

const defaultItems = [{ key: 'xx', label: 'xx' }];

describe('Tabs', () => {
  mountTest(() => <Tabs items={defaultItems} />);
  rtlTest(() => <Tabs items={defaultItems} />);

  describe('editable-card', () => {
    let handleEdit: jest.Mock;
    let wrapper: ReturnType<typeof render>['container'];

    beforeEach(() => {
      handleEdit = jest.fn();
      const { container } = render(
        <Tabs
          type="editable-card"
          onEdit={handleEdit}
          items={[{ key: '1', label: 'foo', children: 'foo' }]}
        />,
      );
      wrapper = container;
    });

    it('add card', () => {
      fireEvent.click(wrapper.querySelector('.sue-tabs-nav-add')!);
      expect(handleEdit.mock.calls[0][1]).toBe('add');
    });

    it('remove card', () => {
      fireEvent.click(wrapper.querySelector('.lucide-x')!);
      expect(handleEdit).toHaveBeenCalledWith('1', 'remove');
    });

    it('validateElement', () => {
      expect(wrapper.querySelectorAll('.sue-tabs-tab').length).toBe(1);
    });
  });

  describe('tabPlacement', () => {
    it('remove card', () => {
      const { container } = render(
        <Tabs
          tabPlacement="start"
          tabBarExtraContent="xxx"
          items={[{ key: '1', label: 'foo', children: 'foo' }]}
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });

  describe('renderTabBar', () => {
    it('custom-tab-bar', () => {
      const { container } = render(
        <Tabs
          renderTabBar={() => <div>custom-tab-bar</div>}
          items={[{ key: '1', label: 'foo', children: 'foo' }]}
        />,
      );
      expect(container.firstChild).toMatchSnapshot();
    });
  });

  it('warning for onNextClick', () => {
    const errorSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
    const onNextClick = { onNextClick() {} } as any;
    render(<Tabs {...onNextClick} items={defaultItems} />);
    expect(errorSpy).toHaveBeenCalledWith(
      'Warning: [sue: Tabs] `onPrevClick` and `onNextClick` has been removed. Please use `onTabScroll` instead.',
    );
    errorSpy.mockRestore();
  });

  it('tabBarGutter should work', () => {
    const items = [
      { key: '1', label: '1' },
      { key: '2', label: '2' },
      { key: '3', label: '3' },
    ];
    const { container: wrapper } = render(<Tabs tabBarGutter={0} items={items} />);
    expect(wrapper.firstChild).toMatchSnapshot();
    const { container: wrapper2 } = render(
      <Tabs tabBarGutter={0} tabPlacement="start" items={items} />,
    );
    expect(wrapper2.firstChild).toMatchSnapshot();
  });

  it('indicator in ConfigProvider should work', () => {
    const { container } = render(
      <ConfigProvider tabs={{ indicator: { size: 12 } }}>
        <Tabs items={[{ key: '1', label: 'foo' }]} className="Tabs_1" />
        <Tabs items={[{ key: '2', label: 'bar' }]} className="Tabs_2" />
        <Tabs items={[{ key: '3', label: 'too' }]} indicator={{ size: 4 }} className="Tabs_3" />
      </ConfigProvider>,
    );

    expect(container.querySelector('.Tabs_1 .sue-tabs-ink-bar')).toHaveStyle({ width: 12 });
    expect(container.querySelector('.Tabs_2 .sue-tabs-ink-bar')).toHaveStyle({ width: 12 });
    expect(container.querySelector('.Tabs_3 .sue-tabs-ink-bar')).toHaveStyle({ width: 4 });
  });

  it('indicator size prop', () => {
    const { container } = render(
      <Tabs indicator={{ size: 10 }} items={[{ key: '1', label: 'Tab 1' }]} />,
    );
    expect(container.querySelector('.sue-tabs-ink-bar')).toHaveStyle({ width: 10 });
  });

  it('support classnames and styles', () => {
    const customClassnames = {
      root: 'test-class',
      item: 'test-item',
      indicator: 'test-indicator',
      header: 'test-header',
      body: 'test-body',
      content: 'test-content',
    };
    const customStyles = {
      root: { color: 'rgb(255, 0, 0)' },
      item: { color: 'rgb(0, 0, 255)' },
      indicator: { color: 'rgb(255, 255, 0)' },
      header: { color: 'rgb(0, 255, 0)' },
      body: { color: 'rgb(0, 128, 128)' },
      content: { color: 'rgb(128, 0, 128)' },
    };
    const { container } = render(
      <Tabs
        defaultActiveKey="1"
        styles={customStyles}
        classNames={customClassnames}
        items={Array.from({ length: 30 }, (_, i) => {
          const id = String(i);
          return {
            label: `Tab-${id}`,
            key: id,
            disabled: i === 28,
            children: `Content of tab ${id}`,
          };
        })}
      />,
    );
    const root = container.querySelector('.sue-tabs');
    const item = container.querySelector('.sue-tabs-tab');
    const indicator = container.querySelector('.sue-tabs-ink-bar');
    const header = container.querySelector('.sue-tabs-nav');
    const body = container.querySelector('.sue-tabs-body');
    const content = container.querySelector('.sue-tabs-content');
    expect(root).toHaveClass(customClassnames.root);
    expect(item).toHaveClass(customClassnames.item);
    expect(indicator).toHaveClass(customClassnames.indicator);
    expect(header).toHaveClass(customClassnames.header);
    expect(body).toHaveClass(customClassnames.body);
    expect(content).toHaveClass(customClassnames.content);
    expect(root).toHaveStyle({ color: customStyles.root.color });
    expect(item).toHaveStyle({ color: customStyles.item.color });
    expect(indicator).toHaveStyle({ color: customStyles.indicator.color });
    expect(header).toHaveStyle({ color: customStyles.header.color });
    expect(body).toHaveStyle({ color: customStyles.body.color });
    expect(content).toHaveStyle({ color: customStyles.content.color });
  });

  describe('Tabs placement transformation', () => {
    const renderTabs = (props: any = {}, direction: 'ltr' | 'rtl' = 'ltr') => {
      return render(
        <ConfigProvider direction={direction}>
          <Tabs {...props} items={[{ label: 'Tab 1', key: '1', children: 'Content 1' }]} />
        </ConfigProvider>,
      );
    };

    it.each([
      ['LTR: start -> left', { tabPlacement: 'start' }, 'ltr', '.sue-tabs-left'],
      ['LTR: end -> right', { tabPlacement: 'end' }, 'ltr', '.sue-tabs-right'],
      ['RTL: start -> right', { tabPlacement: 'start' }, 'rtl', '.sue-tabs-right'],
      ['RTL: end -> left', { tabPlacement: 'end' }, 'rtl', '.sue-tabs-left'],
      ['no placement', {}, 'ltr', '.sue-tabs-top'],
    ])('%s', (_, props, direction, expectedClass) => {
      const { container } = renderTabs(props, direction as 'ltr' | 'rtl');
      expect(container.querySelector(expectedClass)).toBeTruthy();
    });
  });

  it('should support ref', () => {
    const tabsRef = React.createRef<TabsRef>();
    const { unmount } = render(<Tabs ref={tabsRef} items={defaultItems} />);
    expect(tabsRef.current).toBeTruthy();
    expect(tabsRef.current?.nativeElement).toBeInstanceOf(HTMLElement);
    unmount();
    expect(tabsRef.current).toBeNull();
  });
});
