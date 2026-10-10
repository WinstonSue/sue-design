import { expect, test } from '@playwright/test'

test('chromium keeps the sider visual baseline', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'visual baselines are pinned to Chromium')
  await page.goto('/index.html')
  await expect(page.locator('.sue-layout')).toBeVisible()
  await expect(page).toHaveScreenshot('sider-keyboard.png')
})
