import { vi } from 'vitest';

/** Silence expected console.error output inside a suite. */
export default function excludeAllWarning() {
  let spy: ReturnType<typeof vi.spyOn> | undefined;
  beforeEach(() => {
    spy = vi.spyOn(console, 'error').mockImplementation(() => {}) as typeof spy;
  });
  afterEach(() => {
    spy?.mockRestore();
  });
}
