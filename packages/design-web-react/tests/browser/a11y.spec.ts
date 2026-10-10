import { expect, test } from '@playwright/test'
import AxeBuilder from '@axe-core/playwright'

test('sider has no serious accessibility violations', async ({ page }) => {
  await page.goto('/index.html')
  const results = await new AxeBuilder({ page }).include('body').analyze()
  const serious = results.violations.filter((item) => item.impact === 'serious' || item.impact === 'critical')
  expect(serious).toEqual([])
})
