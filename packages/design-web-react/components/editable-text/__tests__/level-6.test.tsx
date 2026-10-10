import React from 'react';
import { describe, expect, it } from 'vitest';

import EditableText from '..';
import { render } from '../../../tests/utils';

describe('EditableText level 6', () => {
  it('renders an h6 with heading font size and line height', () => {
    const { container } = render(<EditableText level={6}>Sixth</EditableText>);
    const heading = container.querySelector('h6');
    expect(heading).toBeTruthy();
    expect(heading?.textContent).toBe('Sixth');
    const css = Array.from(document.querySelectorAll('style')).map((style) => style.innerHTML).join('\n');
    expect(css).toMatch(/h6/);
    expect(css).toMatch(/font-size:\s*(?:14px|var\(--sue-font-size\))/);
    expect(css).toMatch(/line-height:\s*(?:1\.5714285714285714|var\(--sue-line-height\))/);
  });
});
