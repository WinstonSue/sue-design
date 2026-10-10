import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    name: 'design-spec',
    environment: 'node',
    include: ['**/*.test.ts'],
    exclude: ['**/node_modules/**', '**/dist/**'],
    passWithNoTests: true,
  },
});
