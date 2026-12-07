import fs from 'node:fs';
import path from 'node:path';
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import '@w-sue/design-web-react';

import type { DemoTestOptions } from '../../tests/shared/demoTest';

const recorded: Record<string, DemoTestOptions> = {};

vi.mock('../../tests/shared/demoTest', () => {
  const fakeDemoTest = (name: string, option: DemoTestOptions = {}) => {
    recorded[name] = option;
  };
  fakeDemoTest.rootPropsTest = () => {};
  return {
    default: fakeDemoTest,
    rootPropsTest: () => {},
    extendTest: () => {},
    semanticDemoTest: () => {},
  };
});

const packageRoot = path.resolve(__dirname, '../..');
const docsRoot = path.resolve(packageRoot, '../../apps/docs-react/src/pages/components');

function demoTestFiles() {
  const componentsDir = path.join(packageRoot, 'components');
  return fs.readdirSync(componentsDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => entry.name)
    .flatMap((name) => {
      const testsDir = path.join(componentsDir, name, '__tests__');
      if (!fs.existsSync(testsDir)) return [];
      return fs.readdirSync(testsDir)
        .filter((file) => /^demo\.test\.tsx?$/.test(file))
        .map((file) => ({ name, file: path.join(testsDir, file) }));
    });
}

describe('node ssr demos', () => {
  beforeAll(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2016-11-22'));
  });

  afterAll(() => {
    vi.useRealTimers();
  });

  const files = demoTestFiles();

  it('discovers legacy demo test files', () => {
    expect(files.length).toBeGreaterThan(0);
  });

  for (const { name, file } of files) {
    describe(name, () => {
      const demoDir = path.join(docsRoot, name, 'demo');
      const demos = fs.existsSync(demoDir)
        ? fs.readdirSync(demoDir).filter((item) => item.endsWith('.tsx') && !item.includes('_semantic'))
        : [];

      it('loads demo skip options', async () => {
        await import(file);
        expect(recorded[name] === undefined || typeof recorded[name] === 'object').toBe(true);
      });

      for (const demoFile of demos) {
        const skip = recorded[name]?.skip;
        const skipped = Array.isArray(skip) && skip.some((item) => demoFile.includes(String(item)));
        const runner = skipped ? it.skip : it;
        runner(`ssr ${demoFile}`, async () => {
          const mod = await import(path.join(demoDir, demoFile));
          const Demo = mod.default as React.ComponentType;
          expect(() => {
            renderToString(<Demo />);
          }).not.toThrow();
        });
      }
    });
  }
});
