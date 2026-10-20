import { defineConfig, devices } from '@playwright/test';
export default defineConfig({
  testDir: './tests/browser',
  testMatch: 'foundation.docs.spec.ts',
  outputDir: '../../artifacts/foundation-docs',
  timeout: 90000,
  expect: { timeout: 30000 },
  workers: 1,
  reporter: 'line',
  use: { viewport: { width: 1440, height: 1000 }, trace: 'retain-on-failure', screenshot: 'only-on-failure' },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    { stderr: 'ignore', command: 'pnpm --filter docs-vue exec vite --host 127.0.0.1 --port 5183 --strictPort', url: 'http://127.0.0.1:5183', reuseExistingServer: !process.env.CI, timeout: 120000 },
    { stderr: 'ignore', command: 'pnpm --filter docs-react exec vite --host 127.0.0.1 --port 5184 --strictPort', url: 'http://127.0.0.1:5184', reuseExistingServer: !process.env.CI, timeout: 120000 },
  ],
});
