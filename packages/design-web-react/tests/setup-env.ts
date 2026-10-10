import '@testing-library/jest-dom/vitest';
import { defaultConfig } from '../components/theme/internal';

defaultConfig.hashed = false;

const ignoreWarns = [
  'validateDOMNesting',
  'on an unmounted component',
  'not wrapped in act',
  'You called act',
];

const originConsoleError = console.error;
console.error = (...args: unknown[]) => {
  const text = args.map((item) => String(item)).join('').replace(/\n/g, '');
  if (ignoreWarns.every((warn) => !text.includes(warn))) {
    originConsoleError(...args);
  }
};

function useFakeTimers(config?: Parameters<typeof vi.useFakeTimers>[0]) {
  vi.useFakeTimers(config);
  return {
    setSystemTime(date: Date | number) {
      vi.setSystemTime(date);
      return useFakeTimers(config);
    },
  };
}

const jestCompat = {
  fn: vi.fn.bind(vi),
  spyOn: vi.spyOn.bind(vi),
  mocked: vi.mocked?.bind(vi),
  isMockFunction: vi.isMockFunction.bind(vi),
  clearAllMocks: vi.clearAllMocks.bind(vi),
  resetAllMocks: vi.resetAllMocks.bind(vi),
  restoreAllMocks: vi.restoreAllMocks.bind(vi),
  useFakeTimers,
  useRealTimers: vi.useRealTimers.bind(vi),
  advanceTimersByTime: vi.advanceTimersByTime.bind(vi),
  runAllTimers: vi.runAllTimers.bind(vi),
  runOnlyPendingTimers: vi.runOnlyPendingTimers.bind(vi),
  clearAllTimers() {
    if (vi.isFakeTimers()) vi.clearAllTimers();
  },
  createMockFromModule() {
    const fn = vi.fn() as ReturnType<typeof vi.fn> & { default?: ReturnType<typeof vi.fn> };
    fn.default = fn;
    return fn;
  },
  setSystemTime: vi.setSystemTime.bind(vi),
  resetModules() {
    vi.resetModules();
  },
  isolateModules() {
    throw new Error(
      'jest.isolateModules is not a rename target. Use vi.resetModules() and await import().',
    );
  },
  mock() {
    throw new Error('jest.mock is not hoisted. Migrate the call to vi.mock().');
  },
  doMock: vi.doMock.bind(vi),
  unmock: vi.unmock.bind(vi),
  dontMock: vi.unmock.bind(vi),
  requireActual() {
    throw new Error('jest.requireActual is sync. Use await vi.importActual<any>() inside an async vi.mock factory.');
  },
};

(globalThis as typeof globalThis & { jest: typeof jestCompat }).jest = jestCompat;

function matchMediaQuery(query: string) {
  const width = window.innerWidth || 1024;
  const min = query.match(/min-width:\s*(\d+(?:\.\d+)?)px/);
  const max = query.match(/max-width:\s*(\d+(?:\.\d+)?)px/);
  const minOk = min ? width >= Number(min[1]) : true;
  const maxOk = max ? width <= Number(max[1]) : true;
  if (!min && !max) {
    return false;
  }
  return minOk && maxOk;
}

if (typeof window !== 'undefined') {
  window.resizeTo = (width: number, height: number) => {
    Object.defineProperty(window, 'innerWidth', { configurable: true, writable: true, value: width });
    Object.defineProperty(window, 'innerHeight', { configurable: true, writable: true, value: height });
    window.dispatchEvent(new Event('resize'));
  };
  window.scrollTo = () => {};
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: matchMediaQuery(query),
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
  window.AnimationEvent = window.AnimationEvent || window.Event;
  window.TransitionEvent = window.TransitionEvent || (window.Event as typeof window.TransitionEvent);

  if (!window.ResizeObserver) {
    window.ResizeObserver = class ResizeObserver {
      private callback?: ResizeObserverCallback;
      constructor(callback?: ResizeObserverCallback) {
        this.callback = callback;
      }
      observe(target: Element) {
        const rect = target.getBoundingClientRect?.() ?? { width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 };
        this.callback?.([{ target, contentRect: rect } as ResizeObserverEntry], this);
      }
      unobserve() {}
      disconnect() {}
    };
  }

  const originGetComputedStyle = window.getComputedStyle.bind(window);
  window.getComputedStyle = ((elt: Element, pseudoElt?: string | null) => {
    if (pseudoElt) {
      return {
        getPropertyValue: () => '',
      } as unknown as CSSStyleDeclaration;
    }
    return originGetComputedStyle(elt);
  }) as typeof window.getComputedStyle;

  HTMLCanvasElement.prototype.getContext = vi.fn((type: string) => {
    if (type !== '2d') return null;
    const gradient = { addColorStop: vi.fn() };
    return {
      arc: vi.fn(),
      beginPath: vi.fn(),
      clearRect: vi.fn(),
      clip: vi.fn(),
      closePath: vi.fn(),
      createLinearGradient: vi.fn(() => gradient),
      createPattern: vi.fn(),
      createRadialGradient: vi.fn(() => gradient),
      drawImage: vi.fn(),
      fill: vi.fn(),
      fillRect: vi.fn(),
      fillStyle: '',
      fillText: vi.fn(),
      getImageData: vi.fn(() => ({ data: [] })),
      lineTo: vi.fn(),
      measureText: vi.fn(() => ({ width: 0 })),
      moveTo: vi.fn(),
      rect: vi.fn(),
      restore: vi.fn(),
      rotate: vi.fn(),
      save: vi.fn(),
      scale: vi.fn(),
      setTransform: vi.fn(),
      stroke: vi.fn(),
      translate: vi.fn(),
      canvas: document.createElement('canvas'),
    };
  }) as typeof HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.toDataURL = vi.fn(() => 'data:image/png;base64,mock');
}

if (!globalThis.requestAnimationFrame) {
  globalThis.requestAnimationFrame = (callback: FrameRequestCallback) =>
    globalThis.setTimeout(() => callback(Date.now()), 16) as unknown as number;
}
if (!globalThis.cancelAnimationFrame) {
  globalThis.cancelAnimationFrame = (handle: number) => globalThis.clearTimeout(handle);
}
