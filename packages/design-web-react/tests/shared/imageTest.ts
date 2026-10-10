export interface ImageDemoOptions {
  skip?: string[];
  ssr?: boolean | string[];
  only?: string[];
  onlyViewport?: boolean | string[];
  openTriggerClassName?: string;
  mobile?: boolean | string[];
}

export interface ImageDemoCase {
  component: string;
  skip: string[];
  only: string[];
  ssr: boolean;
  onlyViewport?: boolean | string[];
  openTriggerClassName?: string;
}

const cases: ImageDemoCase[] = [];

/** Collected by Playwright. These files are not executed under Vitest. */
export function imageDemoTest(component: string, options: ImageDemoOptions = {}) {
  cases.push({
    component,
    skip: options.skip ?? [],
    only: options.only ?? [],
    ssr: options.ssr === true,
    onlyViewport: options.onlyViewport,
    openTriggerClassName: options.openTriggerClassName,
  });
}

export function getImageDemoCases() {
  return cases;
}
