import * as React from 'react';

import { fireEvent, render } from '../utils';

interface FocusTestOptions {
  refFocus?: boolean;
  blurDelay?: number;
}

function getFocusable(container: HTMLElement) {
  return (
    container.querySelector('input')
    || container.querySelector('textarea')
    || container.querySelector('button')
    || container.querySelector('[tabindex]')
  );
}

export default function focusTest(
  Component: React.ComponentType<any>,
  { refFocus = false, blurDelay = 0 }: FocusTestOptions = {},
) {
  describe('focus and blur', () => {
    let focused = false;
    let blurred = false;
    const mockFocus = vi.spyOn(HTMLElement.prototype, 'focus');
    const mockBlur = vi.spyOn(HTMLElement.prototype, 'blur');

    beforeAll(() => {
      if (refFocus) {
        mockFocus.mockImplementation(() => {
          focused = true;
        });
        mockBlur.mockImplementation(() => {
          blurred = true;
        });
      }
    });

    let holder: HTMLDivElement;
    beforeEach(() => {
      holder = document.createElement('div');
      document.body.appendChild(holder);
      focused = false;
      blurred = false;
    });

    afterEach(() => {
      holder.remove();
    });

    afterAll(() => {
      mockFocus.mockRestore();
      mockBlur.mockRestore();
    });

    if (refFocus) {
      it('Ref: focus() and onFocus', () => {
        const onFocus = vi.fn();
        const ref = React.createRef<any>();
        const { unmount } = render(<Component onFocus={onFocus} ref={ref} />, { container: holder });
        ref.current.focus();
        expect(focused).toBeTruthy();
        unmount();
      });

      it('Ref: blur() and onBlur', () => {
        vi.useFakeTimers();
        const onBlur = vi.fn();
        const ref = React.createRef<any>();
        const { unmount } = render(<Component ref={ref} onBlur={onBlur} />, { container: holder });
        ref.current.focus();
        ref.current.blur();
        if (blurDelay) {
          vi.advanceTimersByTime(blurDelay);
        }
        expect(blurred).toBeTruthy();
        unmount();
        vi.useRealTimers();
      });

      it('Ref: autoFocus', () => {
        const { unmount } = render(<Component autoFocus />, { container: holder });
        expect(focused).toBeTruthy();
        unmount();
      });
    } else {
      it('focus() and onFocus', () => {
        const handleFocus = vi.fn();
        const { unmount } = render(<Component onFocus={handleFocus} />, { container: holder });
        fireEvent.focus(getFocusable(holder)!);
        expect(handleFocus).toHaveBeenCalled();
        unmount();
      });

      it('blur() and onBlur', () => {
        vi.useFakeTimers();
        const handleBlur = vi.fn();
        const { unmount } = render(<Component onBlur={handleBlur} />, { container: holder });
        fireEvent.focus(getFocusable(holder)!);
        fireEvent.blur(getFocusable(holder)!);
        if (blurDelay) {
          vi.advanceTimersByTime(blurDelay);
        }
        expect(handleBlur).toHaveBeenCalled();
        unmount();
        vi.useRealTimers();
      });

      it('autoFocus', () => {
        const handleFocus = vi.fn();
        const { unmount } = render(<Component autoFocus onFocus={handleFocus} />, { container: holder });
        expect(handleFocus).toHaveBeenCalled();
        unmount();
      });
    }
  });
}
