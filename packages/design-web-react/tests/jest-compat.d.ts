import type { Mock, MockInstance } from 'vitest';

declare global {
  const jest: {
    fn: typeof import('vitest').vi.fn;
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
    SpyInstance: MockInstance;
    Mock: Mock;
  };

  namespace jest {
    type SpyInstance<T extends (...args: any[]) => any = (...args: any[]) => any> = MockInstance<T>;
    type Mock<T extends (...args: any[]) => any = (...args: any[]) => any> = import('vitest').Mock<T>;
    interface MockedFunction<T extends (...args: any[]) => any> extends Mock<T> {}
  }
}

export {};
