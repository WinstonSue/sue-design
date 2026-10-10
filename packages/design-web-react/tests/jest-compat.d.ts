import type { CSSProperties } from 'react';
import type { Mock as VitestMock, MockInstance as VitestMockInstance } from 'vitest';

/**
 * Jest writes `fn<Return, Args>()`. Vitest 1.6 writes `fn<Args, Return>()`.
 * The global keeps the Jest argument order and returns a Vitest mock.
 */
type JestFn = <TReturn = any, TArgs extends any[] = any[]>(
  implementation?: (...args: TArgs) => TReturn,
) => VitestMock<TArgs, TReturn>;

declare global {
  const jest: {
    fn: JestFn;
    spyOn: typeof import('vitest').vi.spyOn;
    mocked: typeof import('vitest').vi.mocked;
    isMockFunction: typeof import('vitest').vi.isMockFunction;
    clearAllMocks: typeof import('vitest').vi.clearAllMocks;
    resetAllMocks: typeof import('vitest').vi.resetAllMocks;
    restoreAllMocks: typeof import('vitest').vi.restoreAllMocks;
    useFakeTimers: (config?: Record<string, unknown>) => { setSystemTime: (date: Date | number) => unknown };
    useRealTimers: typeof import('vitest').vi.useRealTimers;
    advanceTimersByTime: typeof import('vitest').vi.advanceTimersByTime;
    runAllTimers: typeof import('vitest').vi.runAllTimers;
    runOnlyPendingTimers: typeof import('vitest').vi.runOnlyPendingTimers;
    clearAllTimers: typeof import('vitest').vi.clearAllTimers;
    setSystemTime: typeof import('vitest').vi.setSystemTime;
    resetModules: () => void;
    isolateModules: (callback: () => void) => void;
    mock: (...args: unknown[]) => void;
    doMock: (...args: unknown[]) => void;
    unmock: (...args: unknown[]) => void;
    dontMock: (...args: unknown[]) => void;
    requireActual: (id: string) => any;
    createMockFromModule: <T = any>(id?: string) => T;
    SpyInstance: VitestMockInstance;
    Mock: VitestMock;
  };

  namespace jest {
    type MockInstance<TArgs extends any[] = any[], TReturns = any> = VitestMockInstance<TArgs, TReturns>;
    type SpyInstance<TArgs extends any[] = any[], TReturns = any> = VitestMockInstance<TArgs, TReturns>;
    type Mock<TArgs extends any[] = any[], TReturns = any> = VitestMock<TArgs, TReturns>;
    interface MockedFunction<T extends (...args: any[]) => any>
      extends Mock<Parameters<T>, ReturnType<T>> {}
  }
}

declare module 'vitest' {
  interface Assertion<T = any> {
    toHaveStyle(css: string | Record<string, any> | CSSProperties): T;
  }
}

export {};
