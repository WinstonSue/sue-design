import reactNode from './packages/design-web-react/vitest.node.config';
import reactSemantic from './packages/design-web-react/vitest.semantic.config';
import reactDemo from './packages/design-web-react/vitest.demo.config';
import reactUnit from './packages/design-web-react/vitest.unit.config';
import { defineWorkspace } from 'vitest/config';

/**
 * Each package owns its environment. This file only lists projects;
 * it does not re-apply a root environment or include glob.
 */
export default defineWorkspace([
  './packages/design-cli/vitest.config.ts',
  './packages/cssinjs/vitest.config.ts',
  './packages/design-web-vue/vitest.config.ts',
  reactUnit,
  reactDemo,
  reactSemantic,
  reactNode,
  './packages/design-spec/vitest.config.ts',
  {
    test: {
      name: 'repo-node',
      environment: 'node',
      include: ['tests/**/*.test.ts'],
    },
  },
]);
