import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as React from 'react';

import { render } from '../utils';
import { TriggerMockContext } from './demoTestContext';

const sharedDir = path.dirname(fileURLToPath(import.meta.url));
const DOCS_ROOT = path.resolve(sharedDir, '../../../../apps/docs-react/src/pages/components');

export interface DemoTestOptions {
  skip?: boolean | string[];
  testRootProps?: false | Record<string, unknown>;
  nameCheckPathOnly?: boolean;
  postRenderFn?: () => void | Promise<void>;
  testingLib?: unknown;
}

export function createPostFn(names: string[]) {
  return () => {
    names.forEach((name) => {
      document
        .querySelector(`[class*="${name}"]`)
        ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));
    });
  };
}

const demoModules = import.meta.glob(
  '../../../../apps/docs-react/src/pages/components/**/demo/*.tsx',
);

function listDemos(component: string, semantic: boolean) {
  const dir = path.join(DOCS_ROOT, component, 'demo');
  if (!fs.existsSync(dir)) {
    return [];
  }
  return fs
    .readdirSync(dir)
    .filter((name) => name.endsWith('.tsx'))
    .filter((name) => (semantic ? name.includes('_semantic') : !name.includes('_semantic')))
    .sort();
}

function shouldSkip(fileName: string, skip?: boolean | string[]) {
  if (skip === true) {
    return true;
  }
  return Array.isArray(skip) && skip.some((item) => fileName.includes(item));
}

async function loadDemo(component: string, fileName: string) {
  const key = `../../../../apps/docs-react/src/pages/components/${component}/demo/${fileName}`;
  const loader = demoModules[key];
  if (!loader) {
    throw new Error(`Missing docs demo ${component}/demo/${fileName}`);
  }
  const mod = (await loader()) as { default: React.ComponentType };
  return mod.default;
}

function baseTest(extend: boolean, component: string, options: DemoTestOptions = {}) {
  for (const fileName of listDemos(component, false)) {
    const testName = extend
      ? `renders components/${component}/demo/${fileName} extend context correctly`
      : `renders components/${component}/demo/${fileName} correctly`;
    const runner = shouldSkip(fileName, options.skip) ? it.skip : it;
    runner(testName, async () => {
      vi.useFakeTimers();
      vi.setSystemTime(new Date('2016-11-22'));
      const Demo = await loadDemo(component, fileName);
      const node = extend ? (
        <TriggerMockContext.Provider value={{ popupVisible: true }}>
          <Demo />
        </TriggerMockContext.Provider>
      ) : (
        <Demo />
      );
      const { container } = render(node);
      expect(container.firstChild).toMatchSnapshot();
      vi.clearAllTimers();
      vi.useRealTimers();
    });
  }
}

export function extendTest(component: string, options: DemoTestOptions = {}) {
  baseTest(true, component, options);
}

export function semanticDemoTest(component: string, options: DemoTestOptions = {}) {
  for (const fileName of listDemos(component, true)) {
    const runner = shouldSkip(fileName, options.skip) ? it.skip : it;
    runner(`renders components/${component}/demo/${fileName} correctly`, async () => {
      const Demo = await loadDemo(component, fileName);
      const { container } = render(<Demo />);
      expect(container.firstChild).toMatchSnapshot();
    });
  }
}

export function rootPropsTest(
  component: string | [string, string],
    customRender?: (
    Component: React.ComponentType<any> & Record<string, any>,
    props: { id: string; className: string; style: React.CSSProperties },
  ) => React.ReactNode,
  config: {
    beforeRender?: () => void;
    findRootElements?: (container: HTMLElement) => ArrayLike<Element> | Element | null;
    afterRender?: (container: HTMLElement) => void;
    name?: string;
    expectCount?: number;
    props?: Record<string, unknown>;
  } = {},
) {
  const componentName = Array.isArray(component) ? component[0] : component;
  const exportName = Array.isArray(component) ? component[1] : '';
  describe(`${Array.isArray(component) ? component.join('.') : component} root props`, () => {
    it('accepts id, className and style on the root node', async () => {
      config.beforeRender?.();
      const mod = await import(`../../components/${componentName}/index.tsx`);
      const Component = (
        exportName ? (mod.default?.[exportName] ?? mod[exportName]) : mod.default
      ) as React.ComponentType<any> & Record<string, any>;
      const props = {
        id: 'test-id',
        className: 'test-class',
        style: { color: 'rgb(255, 0, 0)' },
        ...config.props,
      };
      const node = customRender ? customRender(Component, props) : <Component {...props} />;
      const { container } = render(<>{node}</>);
      const found = config.findRootElements?.(container);
      const roots = !config.findRootElements
        ? Array.from(container.querySelectorAll('#test-id, .test-class'))
        : !found
          ? []
          : found instanceof Element
            ? [found]
            : Array.from(found);
      expect(roots.length).toBeGreaterThanOrEqual(config.expectCount ?? 1);
      const root = roots[0] as HTMLElement;
      expect(root.className).toContain('test-class');
      expect(root.style.color).toBe('rgb(255, 0, 0)');
    });
  });
}

export default function demoTest(component: string, options: DemoTestOptions = {}) {
  baseTest(false, component, options);

  it(`${component} demo files are discoverable`, () => {
    expect(listDemos(component, false).length + listDemos(component, true).length).toBeGreaterThan(0);
  });

  if (options.testRootProps !== false) {
    rootPropsTest(component, undefined, {
      props: typeof options.testRootProps === 'object' ? options.testRootProps : undefined,
    });
  }
}
