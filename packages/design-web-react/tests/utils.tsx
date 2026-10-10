import type { ReactElement } from 'react';
import React, { createRef, StrictMode } from 'react';
import type { RenderOptions } from '@testing-library/react';
import { act, render as testingLibraryRender } from '@testing-library/react';
import { _rs as onEsResize } from '@rc-component/resize-observer/es/utils/observerUtil';
import { vi } from 'vitest';

export function assertsExist<T>(item?: T): asserts item is T {
  expect(item).not.toBeUndefined();
  expect(item).not.toBeNull();
}

let realDate: DateConstructor | undefined;

export function setMockDate(dateString: string | number | Date = '2017-09-18T03:30:07.795Z') {
  const fixed = new Date(dateString);
  realDate = realDate ?? Date;
  vi.useFakeTimers();
  vi.setSystemTime(fixed);
}

export function resetMockDate() {
  vi.useRealTimers();
  if (realDate) {
    globalThis.Date = realDate;
    realDate = undefined;
  }
}

const globalTimeout = globalThis.setTimeout;

export const sleep = async (timeout = 0) => {
  await act(async () => {
    await new Promise((resolve) => {
      globalTimeout(resolve, timeout);
    });
  });
};

const customRender = (ui: ReactElement, options?: Omit<RenderOptions, 'queries'>) =>
  testingLibraryRender(ui, { wrapper: StrictMode, ...options });

export function renderHook<T>(func: () => T): { result: React.RefObject<T | null> } {
  const result = createRef<T | null>();

  const Demo: React.FC = () => {
    (result as React.MutableRefObject<T | null>).current = func();
    return null;
  };

  customRender(<Demo />);
  return { result };
}

/** Render without StrictMode. Use for memo/render-count cases. */
const pureRender = testingLibraryRender;

export { customRender as render, pureRender };

export const triggerResize = (target: Element) => {
  const origin = target.getBoundingClientRect;
  target.getBoundingClientRect = () =>
    ({
      width: 510,
      height: 903,
      top: 0,
      left: 0,
      right: 510,
      bottom: 903,
      x: 0,
      y: 0,
      toJSON() {
        return {};
      },
    }) as DOMRect;

  act(() => {
    onEsResize([{ target } as ResizeObserverEntry]);
  });

  target.getBoundingClientRect = origin;
};

/**
 * Flush fake timers `times` steps. `advanceTime <= 0` runs all pending timers.
 */
export async function waitFakeTimer(advanceTime = 1000, times = 20) {
  if (!vi.isFakeTimers()) return;
  for (let i = 0; i < times; i += 1) {
    await act(async () => {
      await Promise.resolve();
      if (!vi.isFakeTimers()) return;
      if (advanceTime > 0) {
        vi.advanceTimersByTime(advanceTime);
      } else {
        vi.runAllTimers();
      }
    });
  }
}

/** React 19 act-warning friendly timer flush. */
export async function waitFakeTimer19(advanceTime = 1000) {
  await act(async () => {
    await Promise.resolve();
  });
  await act(async () => {
    vi.advanceTimersByTime(advanceTime);
  });
}

export * from '@testing-library/react';
export { act };
