import React from 'react';

import mountTest from '../../../tests/shared/mountTest';
import rtlTest from '../../../tests/shared/rtlTest';
import { render, waitFakeTimer } from '../../../tests/utils';
import type { DropdownProps } from '../dropdown';
import DropdownButton from '../dropdown-button';

let dropdownProps: DropdownProps;

vi.mock('../dropdown', async () => {
  const ActualDropdown = await vi.importActual<any>('../dropdown');
  const ActualDropdownComponent = ActualDropdown.default;
  const h: typeof React = await vi.importActual<any>('react');

  const MockedDropdown: React.FC<DropdownProps> = (props) => {
    const clone: Record<string, any> = {};
    Object.keys(props).forEach((key) => {
      clone[key] = props[key as keyof typeof props];
    });

    dropdownProps = clone;
    const { children, ...restProps } = props;
    return h.createElement(ActualDropdownComponent, { ...restProps }, children);
  };

  return {
    ...ActualDropdown,
    __esModule: true,
    default: MockedDropdown,
  };
});

describe('DropdownButton', () => {
  mountTest(DropdownButton);
  rtlTest(DropdownButton);

  it('pass appropriate props to Dropdown', () => {
    const items = [
      {
        label: 'foo',
        key: '1',
      },
    ];

    const props: DropdownProps = {
      align: {
        offset: [10, 20],
      },
      menu: { items },
      disabled: false,
      trigger: ['hover'],
      open: true,
      onOpenChange: () => {},
    };

    const { rerender } = render(<DropdownButton {...props} />);

    (Object.keys(props) as (keyof DropdownProps)[]).forEach((key) => {
      expect(dropdownProps[key]).toBe(props[key]);
    });

    rerender(<DropdownButton menu={{ items }} open />);
    expect(dropdownProps.open).toBe(true);
  });

  it("don't pass open to Dropdown if it's not exits", () => {
    const items = [
      {
        label: 'foo',
        key: '1',
      },
    ];
    render(<DropdownButton menu={{ items }} />);
    expect('open' in dropdownProps).toBe(false);
  });

  it('should support href like Button', () => {
    const items = [
      {
        label: 'foo',
        key: '1',
      },
    ];
    const { asFragment } = render(<DropdownButton menu={{ items }} href="" />);
    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('have static property for type detecting', () => {
    expect(DropdownButton.__ANT_BUTTON).toBe(true);
  });

  it('should pass mouseEnterDelay and mouseLeaveDelay to Dropdown', () => {
    const items = [
      {
        label: 'foo',
        key: '1',
      },
    ];
    render(<DropdownButton mouseEnterDelay={1} mouseLeaveDelay={2} menu={{ items }} />);
    expect(dropdownProps.mouseEnterDelay).toBe(1);
    expect(dropdownProps.mouseLeaveDelay).toBe(2);
  });

  it('should support classNames.root and styles.root', () => {
    const items = [{ label: 'foo', key: '1' }];
    const { container } = render(
      <DropdownButton
        classNames={{ root: 'test-className' }}
        styles={{ root: { padding: 20 } }}
        menu={{ items }}
        open
      />,
    );
    expect(container.querySelector<HTMLElement>('.sue-dropdown')).toHaveClass('test-className');
    expect(container.querySelector<HTMLElement>('.sue-dropdown')).toHaveStyle({ padding: '20px' });
  });

  it('should support loading', () => {
    const items = [
      {
        label: 'foo',
        key: '1',
      },
    ];
    const { container } = render(<DropdownButton menu={{ items }} loading />);

    expect(container.querySelector('.sue-dropdown-button .sue-btn-loading')).toHaveClass('sue-btn');
  });

  it('should support popupRender', () => {
    const popupRender = jest.fn((menu) => <div>Custom Menu {menu}</div>);
    render(<DropdownButton open popupRender={popupRender} />);
    expect(popupRender).toHaveBeenCalled();
  });

  it('should support focus menu when set autoFocus', async () => {
    jest.useFakeTimers();
    const items = [
      {
        label: 'foo',
        key: '1',
      },
    ];
    try {
      const { getByRole } = render(<DropdownButton open autoFocus menu={{ items }} />);
      await waitFakeTimer();
      expect(getByRole('menuitem', { name: 'foo' })).toHaveFocus();
    } finally {
      jest.useRealTimers();
    }
  });

  it('should support destroyOnHidden', () => {
    render(
      <DropdownButton destroyOnHidden menu={{ items: [] }}>
        test
      </DropdownButton>,
    );
    expect(dropdownProps.destroyOnHidden).toBe(true);
  });
});
