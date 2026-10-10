import { expect, test } from '@playwright/test'

test.describe('keyboard', () => {
  test('sider trigger toggles expanded state', async ({ page }) => {
    await page.goto('/index.html')
    const trigger = page.locator('.sue-layout-sider-trigger')
    await expect(trigger).toHaveAttribute('aria-expanded', 'true')
    await trigger.focus()
    await page.keyboard.press('Enter')
    await expect(trigger).toHaveAttribute('aria-expanded', 'false')
    await expect(page.locator('.sue-layout-sider-collapsed')).toHaveCount(1)
  })

  test('splitter separator accepts arrow keys', async ({ page }) => {
    await page.goto('/index.html?demo=splitter')
    const bar = page.getByRole('separator')
    await bar.focus()
    await expect(bar).toBeFocused()
    await page.keyboard.press('ArrowRight')
    await expect(bar).toBeFocused()
  })
})
