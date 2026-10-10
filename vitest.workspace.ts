import { defineWorkspace } from 'vitest/config';

/**
 * Each package owns its environment. This file only lists projects;
 * it does not re-apply a root environment or include glob.
 */
export default defineWorkspace([
  './packages/cssinjs/vitest.config.ts',
  './packages/design-web-vue/vitest.config.ts',
  './packages/design-web-react/vitest.unit.config.ts',
  './packages/design-web-react/vitest.demo.config.ts',
  './packages/design-web-react/vitest.semantic.config.ts',
  './packages/design-web-react/vitest.node.config.ts',
  './packages/design-spec/vitest.config.ts',
  {
    test: {
      name: 'repo-node',
      environment: 'node',
      include: ['tests/**/*.test.ts'],
    },
  },
]);
