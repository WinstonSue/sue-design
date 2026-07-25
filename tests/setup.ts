import '@testing-library/jest-dom/vitest'
import { vi } from 'vitest'

Object.defineProperty(window, 'requestAnimationFrame', {
  configurable: true,
  writable: true,
  value: (callback: FrameRequestCallback) => window.setTimeout(() => {
    if (typeof globalThis.getComputedStyle === 'function') {
      callback(Date.now())
    }
  }, 16),
})

Object.defineProperty(window, 'cancelAnimationFrame', {
  configurable: true,
  writable: true,
  value: (handle: number) => window.clearTimeout(handle),
})

if (!window.matchMedia) {
  window.matchMedia = vi.fn().mockImplementation(query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(listener => listener?.({ matches: false, media: query })),
    removeListener: vi.fn(),
    addEventListener: vi.fn((_event, listener) => listener?.({ matches: false, media: query })),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }))
}

if (!window.ResizeObserver) {
  window.ResizeObserver = class ResizeObserver {
    constructor(private callback?: ResizeObserverCallback) {}
    observe(target: Element) {
      const contentRect = typeof target.getBoundingClientRect === 'function'
        ? target.getBoundingClientRect()
        : ({ width: 0, height: 0, top: 0, left: 0, right: 0, bottom: 0 } as DOMRect)
      this.callback?.(
        [
          {
            target,
            contentRect,
          } as ResizeObserverEntry,
        ],
        this,
      )
    }
    unobserve() {}
    disconnect() {}
  }
}

if (!window.IntersectionObserver) {
  window.IntersectionObserver = class IntersectionObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
    takeRecords() {
      return []
    }
  } as any
}

Object.defineProperty(window, 'scrollTo', {
  configurable: true,
  writable: true,
  value: vi.fn(),
})

Object.defineProperty(Element.prototype, 'scrollTo', {
  configurable: true,
  writable: true,
  value: vi.fn(),
})

if (!Element.prototype.scrollIntoView) {
  Element.prototype.scrollIntoView = vi.fn()
}

if (!HTMLCanvasElement.prototype.getContext) {
  HTMLCanvasElement.prototype.getContext = vi.fn()
}

HTMLCanvasElement.prototype.getContext = vi.fn((type: string) => {
  if (type !== '2d') {
    return null
  }

  return {
    arc: vi.fn(),
    beginPath: vi.fn(),
    clearRect: vi.fn(),
    closePath: vi.fn(),
    drawImage: vi.fn(),
    fill: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
    getImageData: vi.fn(() => ({ data: [] })),
    lineTo: vi.fn(),
    measureText: vi.fn(() => ({
      width: 50,
      fontBoundingBoxAscent: 10,
      fontBoundingBoxDescent: 2,
    })),
    moveTo: vi.fn(),
    putImageData: vi.fn(),
    rect: vi.fn(),
    restore: vi.fn(),
    rotate: vi.fn(),
    save: vi.fn(),
    scale: vi.fn(),
    setLineDash: vi.fn(),
    stroke: vi.fn(),
    strokeRect: vi.fn(),
    strokeText: vi.fn(),
    translate: vi.fn(),
    canvas: document.createElement('canvas'),
    fillStyle: '',
    font: '',
    globalAlpha: 1,
    lineCap: '',
    lineDashOffset: 0,
    lineJoin: '',
    lineWidth: 1,
    strokeStyle: '',
    textAlign: '',
    textBaseline: '',
  }
}) as any

HTMLCanvasElement.prototype.toDataURL = vi.fn(() => 'data:image/png;base64,mock')

if (typeof CanvasRenderingContext2D === 'undefined') {
  Object.defineProperty(globalThis, 'CanvasRenderingContext2D', {
    configurable: true,
    writable: true,
    value: class CanvasRenderingContext2D {
      drawImage() {}
    },
  })
}

if (!SVGElement.prototype.getBBox) {
  SVGElement.prototype.getBBox = () => ({
    x: 0,
    y: 0,
    width: 0,
    height: 0,
  } as DOMRect)
}

const originGetComputedStyle = window.getComputedStyle.bind(window)
Object.defineProperty(window, 'getComputedStyle', {
  configurable: true,
  writable: true,
  value: (elt: Element) => originGetComputedStyle(elt),
})
Object.defineProperty(globalThis, 'getComputedStyle', {
  configurable: true,
  writable: true,
  value: window.getComputedStyle,
})

const originGetBoundingClientRect = HTMLElement.prototype.getBoundingClientRect
HTMLElement.prototype.getBoundingClientRect = function () {
  const rect = originGetBoundingClientRect.call(this)
  if (rect.width || rect.height) {
    return rect
  }

  const height = Number.parseFloat(this.dataset?.height || this.style.height || '') || 0
  const width = Number.parseFloat(this.style.width || '') || 0
  return {
    ...rect,
    width,
    height,
    top: 0,
    left: 0,
    right: width,
    bottom: height,
    x: 0,
    y: 0,
    toJSON: () => ({}),
  } as DOMRect
}
