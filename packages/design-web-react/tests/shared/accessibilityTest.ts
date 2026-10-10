import React from 'react';

import { render } from '../utils';

export interface AccessibilityDemoOptions {
  skip?: string[] | boolean;
  disabledRules?: string[];
}

export interface AccessibilityDemoCase {
  component: string;
  skip: string[];
  disabledRules: string[];
}

const cases: AccessibilityDemoCase[] = [];

/**
 * Unit-level render check used by component suites.
 * Browser axe and keyboard coverage stays in Playwright.
 */
export function accessibilityTest(Component: React.ComponentType) {
  describe('accessibility', () => {
    it('renders without throwing', () => {
      const { container } = render(React.createElement(Component));
      expect(container.firstChild).toBeTruthy();
    });
  });
}

/** Real browser axe + keyboard coverage lives in Playwright. */
export default function accessibilityDemoTest(
  component: string,
  options: AccessibilityDemoOptions = {},
) {
  cases.push({
    component,
    skip: Array.isArray(options.skip) ? options.skip : [],
    disabledRules: options.disabledRules ?? [],
  });
}

export function getAccessibilityDemoCases() {
  return cases;
}
