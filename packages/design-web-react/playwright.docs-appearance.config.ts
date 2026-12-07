import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/browser',
  testMatch: 'appearance.docs.spec.ts',
  outputDir: '../../artifacts/docs-appearance',
  timeout: 180000,
  expect: { timeout: 30000 },
  workers: 2,
  reporter: 'line',
  use: { actionTimeout: 15000, navigationTimeout: 30000, trace: 'retain-on-failure', screenshot: 'only-on-failure', permissions: ['clipboard-read', 'clipboard-write'] },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    { command: 'pnpm --filter docs-vue exec vite preview --host 127.0.0.1 --port 5193 --strictPort', url: 'http://127.0.0.1:5193', reuseExistingServer: !process.env.CI, timeout: 120000 },
    { command: 'pnpm --filter docs-react exec vite preview --host 127.0.0.1 --port 5194 --strictPort', url: 'http://127.0.0.1:5194', reuseExistingServer: !process.env.CI, timeout: 120000 },
  ],
});
