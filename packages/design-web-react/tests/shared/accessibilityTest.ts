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
