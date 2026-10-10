export interface ImageDemoOptions {
  skip?: string[];
  ssr?: boolean;
  only?: string[];
}

export interface ImageDemoCase {
  component: string;
  skip: string[];
  only: string[];
  ssr: boolean;
}

const cases: ImageDemoCase[] = [];

/** Collected by Playwright. These files are not executed under Vitest. */
export function imageDemoTest(component: string, options: ImageDemoOptions = {}) {
  cases.push({
    component,
    skip: options.skip ?? [],
    only: options.only ?? [],
    ssr: options.ssr === true,
  });
}

export function getImageDemoCases() {
  return cases;
}
