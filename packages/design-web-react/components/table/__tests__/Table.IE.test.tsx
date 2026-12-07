import { createProxyImperativeHandle } from '../../_util/hooks/useProxyImperativeHandle';

describe('Table reference fallback', () => {
  it('attaches the imperative methods to the DOM when Proxy is unavailable', () => {
    const nativeElement = document.createElement('div');
    const scrollTo = vi.fn();
    const handle = { nativeElement, scrollTo };
    let reference: HTMLElement;

    // JSDOM itself needs Proxy to create elements and DOM collections.
    vi.stubGlobal('Proxy', undefined);
    try {
      reference = createProxyImperativeHandle(handle);
    } finally {
      vi.unstubAllGlobals();
    }

    expect(reference).toBe(nativeElement);
    expect(reference).toHaveProperty('nativeElement', nativeElement);
    expect(reference).toHaveProperty('scrollTo', scrollTo);
  });
});
