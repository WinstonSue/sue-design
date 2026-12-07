import { defineConfig, devices } from '@playwright/test'

const port = Number(process.env.SUE_BROWSER_TEST_PORT || 4179)
const vuePort = port + 1

export default defineConfig({
  testDir: './tests/browser',
  // Docs suites use dedicated configs that start both framework documentation servers.
  testIgnore: '**/*.docs.spec.ts',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'line',
  use: {
    baseURL: `http://127.0.0.1:${port}`,
    trace: 'retain-on-failure',
  },
  webServer: [
    {
      command: `pnpm exec vite --config tests/browser/vite.config.ts --port ${port} --strictPort`,
      port,
      reuseExistingServer: false,
    },
    {
      command: `pnpm exec vite --config tests/browser/vite.config.ts --port ${vuePort} --strictPort`,
      cwd: '../design-web-vue',
      port: vuePort,
      reuseExistingServer: false,
    },
  ],
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
})
