import { defineConfig } from 'vitest/config';

/**
 * Workspace members do not inherit this file's test environment.
 * Keep it empty so a root run cannot force Node onto framework projects.
 */
export default defineConfig({
  test: {
    include: [],
    passWithNoTests: true,
  },
});
