import React from 'react';

import type { DrawerProps } from '..';
import Drawer from '..';
import { act, fireEvent, render } from '../../../tests/utils';
import ConfigProvider from '../../config-provider';

const DrawerTest: React.FC<DrawerProps> = (props) => (
  <Drawer open getContainer={false} {...props}>
    Here is content of Drawer
  </Drawer>
);

describe('Drawer', () => {
  beforeEach(() => {
    jest.useFakeTimers();
  });

  afterEach(() => {
    jest.useRealTimers();
  });

  function triggerMotion() {
    act(() => {
      jest.runAllTimers();
    });

    const mask = document.querySelector('.sue-drawer-mask');
    if (mask) {
      fireEvent.animationEnd(mask);
    }

    const panel = document.querySelector('.sue-drawer-section');
    if (panel) {
      fireEvent.animationEnd(panel);
    }

    const contentWrapper = document.querySelector('.sue-drawer-content-wrapper');
    if (contentWrapper) {
      fireEvent.animationEnd(contentWrapper);
    }

    act(() => {
      jest.runAllTimers();
    });
  }

  it('render correctly', () => {
    const { container, asFragment, rerender } = render(<DrawerTest />);
    expect(container.querySelector('.sue-drawer-body')).toBeTruthy();

    rerender(<DrawerTest open={false} />);

    expect(container.querySelector('.sue-drawer-body')?.textContent).toBe(
      'Here is content of Drawer',
    );

    expect(asFragment().firstChild).toMatchSnapshot();
  });

  it('mask trigger onClose', () => {
    const onClose = jest.fn();
    const { container } = render(<DrawerTest onClose={onClose} />);

    fireEvent.click(container.querySelector('.sue-drawer-mask')!);
    expect(onClose).toHaveBeenCalled();
  });

  it('close button trigger onClose', () => {
    const onClose = jest.fn();
    const { container } = render(<DrawerTest onClose={onClose} />);

    fireEvent.click(container.querySelector('.sue-drawer-close')!);
    expect(onClose).toHaveBeenCalled();
  });

  it('mask.closable no trigger onClose', () => {
    const onClose = jest.fn();
    const { container } = render(<DrawerTest onClose={onClose} mask={{ closable: false }} />);

    fireEvent.click(container.querySelector('.sue-drawer-mask')!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("mask.closable no trigger onClose by ConfigProvider's drawer config", () => {
    const onClose = jest.fn();
    const { container } = render(
      <ConfigProvider drawer={{ mask: { closable: false } }}>
        <DrawerTest onClose={onClose} />
      </ConfigProvider>,
    );
    fireEvent.click(container.querySelector('.sue-drawer-mask')!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("mask.closable no trigger onClose when drawer mask.closable is false and ConfigProvider's drawer config is true", () => {
    const onClose = jest.fn();
    const { container } = render(
      <ConfigProvider drawer={{ mask: { closable: false } }}>
        <DrawerTest onClose={onClose} mask={{ closable: false }} />
      </ConfigProvider>,
    );
    fireEvent.click(container.querySelector('.sue-drawer-mask')!);
    expect(onClose).not.toHaveBeenCalled();
  });

  it("mask.closable trigger onClose when drawer mask.closable is true and ConfigProvider's drawer config is false", () => {
    const onClose = jest.fn();
    const { container } = render(
      <ConfigProvider drawer={{ mask: { closable: false } }}>
        <DrawerTest onClose={onClose} mask={{ closable: true }} />
      </ConfigProvider>,
    );
    fireEvent.click(container.querySelector('.sue-drawer-mask')!);
    expect(onClose).toHaveBeenCalled();
  });

  it('dom should be removed after close when destroyOnHidden is true', () => {
    const { container, rerender } = render(<DrawerTest destroyOnHidden />);
    expect(container.querySelector('.sue-drawer')).toBeTruthy();

    rerender(<DrawerTest destroyOnHidden open={false} />);
    act(() => {
      jest.runAllTimers();
    });

    expect(container.querySelector('.sue-drawer')).toBeFalsy();
  });

  it('dom should be existed after close when destroyOnHidden is false', () => {
    const { container, rerender } = render(<DrawerTest />);
    expect(container.querySelector('.sue-drawer')).toBeTruthy();

    rerender(<DrawerTest open={false} />);
    act(() => {
      jest.runAllTimers();
    });
    fireEvent.animationEnd(container.querySelector('.sue-drawer-section')!);

    expect(container.querySelector('.sue-drawer')).toBeTruthy();
  });

  it('dom should be existed after close twice when getContainer is false', () => {
    const { container, rerender } = render(<DrawerTest open getContainer={false} />);
    expect(container.querySelector('.sue-drawer-section')).toBeTruthy();

    // Hide
    rerender(<DrawerTest open={false} getContainer={false} />);
    triggerMotion();
    expect(container.querySelector('.sue-drawer-content-wrapper-hidden')).toBeTruthy();

    // Show
    rerender(<DrawerTest open getContainer={false} />);
    expect(container.querySelector('.sue-drawer-content-wrapper')).toBeTruthy();
    expect(container.querySelector('.sue-drawer-content-wrapper-hidden')).toBeFalsy();

    // Hide
    rerender(<DrawerTest open={false} getContainer={false} />);
    triggerMotion();
    expect(container.querySelector('.sue-drawer-content-wrapper-hidden')).toBeTruthy();
  });

  it('test afterOpenChange', async () => {
    const afterOpenChange = jest.fn();
    const { rerender } = render(<DrawerTest open afterOpenChange={afterOpenChange} />);
    rerender(<DrawerTest open={false} afterOpenChange={afterOpenChange} />);

    triggerMotion();

    expect(afterOpenChange).toHaveBeenCalledTimes(1);
  });

  it('should support children ref', () => {
    const fn = jest.fn();

    const refCallback = (ref: HTMLDivElement | null) => {
      expect(typeof ref).toBe('object');
      fn();
    };

    const RefDemo: React.FC = () => {
      const ref = React.useRef<HTMLDivElement>(null);
      const [open, setOpen] = React.useState(false);

      React.useEffect(() => {
        if (open) {
          refCallback(ref.current!);
        }
      }, [open]);

      return (
        <>
          <a onClick={() => setOpen(true)}>open</a>
          <Drawer open={open}>
            <div ref={ref} />
          </Drawer>
        </>
      );
    };
    const { container } = render(<RefDemo />);
    fireEvent.click(container.querySelector('a')!);
    expect(fn).toHaveBeenCalled();
  });
});
