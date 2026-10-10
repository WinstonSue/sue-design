import { reactProject } from './vitest.shared';

export default reactProject({
  name: 'react-semantic',
  environment: 'jsdom',
  include: [
    'components/**/__tests__/**/*semantic*.test.ts',
    'components/**/__tests__/**/*semantic*.test.tsx',
  ],
});
