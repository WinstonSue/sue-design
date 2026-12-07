import { expect, test } from '@playwright/test'

test('chromium keeps the sider visual baseline', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'visual baselines are pinned to Chromium')
  await page.goto('/index.html')
  await expect(page.locator('.sue-layout')).toBeVisible()
  await expect(page.locator('.sue-layout-sider')).toHaveCSS('background-color', 'rgb(24, 24, 24)')
  const screenshot = process.platform === 'linux' && process.arch === 'arm64'
    ? 'sider-keyboard-arm64.png'
    : 'sider-keyboard.png'
  await expect(page).toHaveScreenshot(screenshot, { threshold: 0 })
})
