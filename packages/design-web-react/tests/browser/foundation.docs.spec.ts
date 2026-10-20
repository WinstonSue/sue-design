import { test, expect } from '@playwright/test';

// Compare the same standalone documentation demos; screenshots are review evidence, not baselines.
const components = ['button', 'input', 'select', 'cascader', 'date-picker', 'dropdown', 'menu', 'layout', 'modal', 'drawer', 'tooltip', 'popover', 'card', 'segmented', 'tabs', 'form', 'table', 'message', 'notification', 'pagination'];
for (const [framework, port] of [['Vue', 5183], ['React', 5184]] as const) {
  for (const mode of ['light', 'dark'] as const) {
    test(`${framework} ${mode} component documentation`, async ({ page }, info) => {
      test.setTimeout(240000);
      await page.addInitScript(mode => {
        localStorage.setItem('docs-react-dark', mode === 'dark' ? '1' : '0');
        localStorage.setItem('theme-mode', mode);
        localStorage.setItem('dark-mode', String(mode === 'dark'));
        localStorage.setItem('locale', 'zh-CN');
      }, mode);
      for (const component of components) {
        await test.step(component, async () => {
          const sample = component === 'menu' ? 'horizontal' : component === 'drawer' ? 'basic-right' : ['message', 'notification'].includes(component) ? 'hooks' : 'basic';
          await page.goto(`http://127.0.0.1:${port}/~demos/${component}-demo-${sample}`);
          await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
          await expect(page.getByText('Demo not found', { exact: false })).toHaveCount(0);
          const prefixes: Record<string, string> = { button: 'btn', input: 'input', select: 'select', cascader: 'select', 'date-picker': 'picker', modal: 'btn', drawer: 'btn', message: 'btn', notification: 'btn', popover: 'btn' };
          if (!['tooltip', 'dropdown'].includes(component)) {
            await expect(page.locator(`.sue-${prefixes[component] || component}`).first()).toBeVisible();
          }
          if (component === 'tooltip') {
            await page.getByText('Tooltip will show on mouse enter.').hover();
            await expect(page.getByRole('tooltip').filter({ hasText: 'prompt text' })).toBeInViewport();
          }
          if (component === 'popover' || component === 'dropdown') {
            await page.getByText('Hover me', { exact: true }).hover();
            const popup = page.locator(component === 'popover' ? '.sue-popover' : '.sue-dropdown').filter({ visible: true });
            await expect(popup).toBeInViewport();
            await expect(popup).toHaveCSS('opacity', '1');
          }
          if (component === 'modal' || component === 'drawer') {
            await page.getByRole('button').first().click();
            await expect(page.getByRole('dialog').filter({ hasText: component === 'modal' ? 'Basic Modal' : 'Basic Drawer' })).toBeInViewport();
          }
          if (component === 'message' || component === 'notification') {
            await page.getByRole('button').first().click();
            await expect(page.getByText('Hello, Sue Design!', { exact: true })).toBeInViewport();
          }
          await page.screenshot({ path: info.outputPath(`${component}.png`), animations: 'disabled' });
        });
      }
    });
  }
}

test('specification pages render live light/dark tokens in both languages', async ({ page }, info) => {
  for (const suffix of ['-cn', '']) {
    for (const [name, group] of [['colors', 'gray'], ['radius', 'radius'], ['shadow', 'elevation'], ['motion', 'motion'], ['dark', 'neutral']] as const) {
      await page.goto(`http://127.0.0.1:5184/guide/spec/${name}${suffix}`);
      await expect(page.locator(`section[aria-label="${group} light"]`)).toBeVisible();
      await expect(page.locator(`section[aria-label="${group} dark"]`)).toBeVisible();
      await expect(page.locator('spectokens')).toHaveCount(0);
      await page.screenshot({ path: info.outputPath(`${name}${suffix}.png`), animations: 'disabled' });
    }
  }
});
