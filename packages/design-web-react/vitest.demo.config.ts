import { reactProject } from './vitest.shared';

export default reactProject({
  name: 'react-demo',
  environment: 'jsdom',
  include: [
    'components/**/__tests__/demo.test.ts',
    'components/**/__tests__/demo.test.tsx',
    'components/**/__tests__/demo-extend.test.ts',
    'components/**/__tests__/demo-extend.test.tsx',
  ],
});
