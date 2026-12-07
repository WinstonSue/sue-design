import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as React from 'react';
import { MemoryRouter } from 'react-router-dom';

import { DocsThemeProvider } from '../../../../apps/docs-react/src/context/DocsTheme';
import { resetWarned } from '../../components/_util/warning';
import { act, render } from '../utils';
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
const componentModules = import.meta.glob('../../components/*/index.{ts,tsx}');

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

function renderDocsDemo(component: string, demo: React.ReactNode) {
  const { container } = render(
    <MemoryRouter initialEntries={[`/components/${component}`]}>
      <DocsThemeProvider>{demo}</DocsThemeProvider>
    </MemoryRouter>,
  );
  const surface = container.querySelector('.docs-site');
  if (!surface) {
    throw new Error(`Missing docs surface for ${component}`);
  }
  return surface;
}

function demoSnapshot(surface: Element) {
  const children = Array.from(surface.childNodes);
  return children.length > 1 ? children : children[0] ?? null;
}

async function snapshotDemo(
  component: string,
  fileName: string,
  extend: boolean,
  postRenderFn?: DemoTestOptions['postRenderFn'],
) {
  vi.useFakeTimers();
  vi.setSystemTime(new Date('2016-11-22'));
  const warnings = new Set<string>();
  const reportError = console.error;
  const warningSpy = extend
    ? vi.spyOn(console, 'error').mockImplementation((message, ...args) => {
        if (typeof message === 'string' && /^Warning: (?:\[(?:sue|antd): |`)/.test(message)) {
          warnings.add(message);
        }
        reportError(message, ...args);
      })
    : undefined;
  try {
    if (extend) {
      resetWarned();
    }
    const Demo = await loadDemo(component, fileName);
    const demo = extend ? (
      <TriggerMockContext.Provider value={{ popupVisible: true }}>
        <Demo />
      </TriggerMockContext.Provider>
    ) : (
      <Demo />
    );
    const surface = renderDocsDemo(component, demo);
    if (postRenderFn) {
      await act(postRenderFn);
    }
    expect(demoSnapshot(surface)).toMatchSnapshot();
    if (extend) {
      expect([...warnings]).toMatchSnapshot();
    }
  } finally {
    warningSpy?.mockRestore();
    vi.clearAllTimers();
    vi.useRealTimers();
  }
}

function baseTest(extend: boolean, component: string, options: DemoTestOptions = {}) {
  for (const fileName of listDemos(component, false)) {
    const testName = extend
      ? `renders components/${component}/demo/${fileName} extend context correctly`
      : `renders components/${component}/demo/${fileName} correctly`;
    const runner = shouldSkip(fileName, options.skip) ? it.skip : it;
    runner(testName, () => snapshotDemo(component, fileName, extend, options.postRenderFn));
  }
}

export function extendTest(component: string, options: DemoTestOptions = {}) {
  baseTest(true, component, options);
}

export function semanticDemoTest(component: string, options: DemoTestOptions = {}) {
  for (const fileName of listDemos(component, true)) {
    const runner = shouldSkip(fileName, options.skip) ? it.skip : it;
    runner(`renders components/${component}/demo/${fileName} correctly`, () =>
      snapshotDemo(component, fileName, false, options.postRenderFn),
    );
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
    findStyleElement?: (root: HTMLElement) => HTMLElement | null;
    afterRender?: (container: HTMLElement) => void;
    name?: string;
    expectCount?: number;
    props?: Record<string, unknown>;
  } = {},
) {
  const componentName = Array.isArray(component) ? component[0] : component;
  const exportName = Array.isArray(component) ? component[1] : '';
  describe(`${config.name ?? (Array.isArray(component) ? component.join('.') : component)} root props`, () => {
    it('accepts id, className and style on the root node', async () => {
      config.beforeRender?.();
      const entry = `../../components/${componentName}/index`;
      const loader = componentModules[`${entry}.tsx`] ?? componentModules[`${entry}.ts`];
      if (!loader) {
        throw new Error(`Missing component entry for ${componentName}`);
      }
      const mod = (await loader()) as Record<string, any>;
      const Component = (
        exportName ? (mod.default?.[exportName] ?? mod[exportName]) : mod.default
      ) as React.ComponentType<any> & Record<string, any>;
      const props = {
        id: 'test-id',
        className: 'test-class',
        style: { color: 'rgb(255, 0, 0)' },
        ...config.props,
      };
      const Subject = () => <>{customRender ? customRender(Component, props) : <Component {...props} />}</>;
      const { container } = render(<Subject />);
      config.afterRender?.(container);
      const found = config.findRootElements?.(container);
      const roots = !config.findRootElements
        ? Array.from(container.querySelectorAll('#test-id, .test-class'))
        : !found
          ? []
          : found instanceof Element
            ? [found]
            : Array.from(found);
      expect(roots.length).toBeGreaterThanOrEqual(config.expectCount ?? 1);
      const root = (roots.find((node) => node.classList.contains('test-class')) ?? roots[0]) as HTMLElement;
      expect(root).toHaveClass('test-class');
      const styleElement = config.findStyleElement ? config.findStyleElement(root) : root;
      expect(styleElement?.style.color).toBe('rgb(255, 0, 0)');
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
