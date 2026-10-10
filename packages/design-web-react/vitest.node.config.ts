import { reactProject } from './vitest.shared';

export default reactProject({
  name: 'react-node',
  environment: 'node',
  include: [
    'components/**/__tests__/node.test.ts',
    'components/**/__tests__/node.test.tsx',
  ],
});
