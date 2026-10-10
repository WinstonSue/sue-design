import { reactProject } from './vitest.shared';

const browserOwned = [
  '**/image.test.ts',
  '**/image.test.tsx',
  '**/a11y.test.ts',
  '**/a11y.test.tsx',
];

const nonUnit = [
  ...browserOwned,
  '**/demo.test.ts',
  '**/demo.test.tsx',
  '**/demo-extend.test.ts',
  '**/demo-extend.test.tsx',
  '**/demo-semantic.test.ts',
  '**/demo-semantic.test.tsx',
  '**/*semantic*.test.ts',
  '**/*semantic*.test.tsx',
  '**/node.test.ts',
  '**/node.test.tsx',
];

export default reactProject({
  name: 'react-unit',
  environment: 'jsdom',
  include: [
    'components/**/__tests__/**/*.test.ts',
    'components/**/__tests__/**/*.test.tsx',
    'tests/**/*.test.ts',
    'tests/**/*.test.tsx',
  ],
  exclude: nonUnit,
});
