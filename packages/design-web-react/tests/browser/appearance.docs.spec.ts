import { test, expect } from '@playwright/test';

// Whole document pages, rather than standalone demos: verify theme and layout together.
for (const [framework, port] of [['Vue', 5193], ['React', 5194]] as const) {
  const vue = framework === 'Vue';
  const header = vue ? '.sue-doc-header' : '.docs-react-header';
  const content = vue ? '.sue-doc-main-content' : '.docs-react-content';
  const sider = vue ? '.sue-doc-main-sider' : '.docs-react-aside';
  const toc = vue ? '.sue-doc-main-section' : '.docs-react-toc';
  const demo = vue ? '.sue-doc-demo-box' : '.docs-react-demo-box';

  for (const mode of ['light', 'dark']) {
    for (const suffix of ['-cn', '']) {
      for (const width of [1440, 1024, 390]) {
        test(`${framework} ${mode} ${suffix || 'en'} ${width}`, async ({ page }, info) => {
          await page.setViewportSize({ width, height: 1000 });
          await page.addInitScript(({ mode, suffix }) => {
            localStorage.setItem('docs-react-dark', mode === 'dark' ? '1' : '0');
            localStorage.setItem('theme-mode', mode);
            localStorage.setItem('dark-mode', String(mode === 'dark'));
            localStorage.setItem('locale', suffix ? 'zh-CN' : 'en-US');
          }, { mode, suffix });
          for (const component of ['button', 'input', 'form', 'table', 'overview', 'guide']) {
            await test.step(component, async () => {
              const path = component === 'guide'
                ? vue ? '/docs/vue/customize-theme' : '/guide/spec/colors'
                : `/components/${component}`;
              await page.goto(`http://127.0.0.1:${port}${path}${suffix}`);
              await expect(page.locator('html')).toHaveAttribute('data-theme', mode);
              await expect(page.locator(`${content} h1`).first()).toBeVisible();
              await expect(page.locator(header)).toHaveCSS('height', '64px');
              await expect(page.locator(content)).toHaveCSS('background-color', mode === 'dark' ? 'rgb(24, 24, 24)' : 'rgb(255, 255, 255)');
              await expect(page.locator('.docs-page')).toHaveCSS('background-color', mode === 'dark' ? 'rgb(13, 13, 13)' : 'rgb(249, 249, 249)');
              const documentImages = page.locator('.vp-doc img:not(.vp-raw *)');
              if (await documentImages.count()) await expect(documentImages.first()).toHaveCSS('max-width', '100%');
              await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
              if (width >= 768) {
                await expect(page.locator(sider)).toBeVisible();
                await expect(page.locator(sider)).toHaveCSS('width', '240px');
              }
              else {
                await expect(page.locator(sider)).not.toBeVisible();
              }
              if (component === 'button') {
                await expect(page.locator(demo).first()).toHaveCSS('border-radius', '12px');
                await expect(page.locator(toc)).toBeVisible({ visible: width >= 1280 });
                const card = page.locator(demo).first();
                await card.scrollIntoViewIfNeeded();
                const expand = card.locator(vue ? '.sue-doc-demo-box-expand-icon' : 'button[aria-expanded]');
                await expand.click();
                await expect(card.locator(vue ? '.cm-editor' : 'pre')).toBeVisible();
                const copy = card.locator(vue ? '.sue-doc-demo-box-actions button' : 'button[aria-label="Copy source"]').filter({ has: page.locator('svg') });
                if (vue) await copy.nth(1).click();
                else await copy.click();
                await expect.poll(() => page.evaluate(() => Promise.race([navigator.clipboard.readText(), new Promise<string>(resolve => setTimeout(() => resolve('clipboard pending'), 1000))]))).toContain(vue ? '<template>' : 'import');
                await expand.click();
                await expect(card.locator(vue ? '.sue-doc-demo-box-code' : '.docs-react-demo-box-code')).toHaveCount(0);
                if (width === 1440 && suffix) {
                  await card.evaluate(el => window.scrollTo(0, window.scrollY + el.getBoundingClientRect().top - 96));
                  await page.screenshot({ path: info.outputPath('button-demos.png'), animations: 'disabled' });
                }
                await page.evaluate(() => window.scrollTo(0, 0));
              }
              await page.screenshot({ path: info.outputPath(`${component}.png`), animations: 'disabled' });
            });
          }
          if (width === 390) {
            await page.goto(`http://127.0.0.1:${port}/components/input${suffix}`);
            await expect(page.locator(`${content} h1`).first()).toBeVisible();
            await page.getByRole('button', { name: suffix ? '打开导航' : 'Open navigation', exact: true }).click();
            const drawer = page.getByRole('dialog');
            await expect(drawer).toBeVisible();
            await drawer.locator('.sue-menu-item').filter({ hasText: 'Button' }).first().click();
            await expect(page).toHaveURL(new RegExp(`/components/button${suffix}$`));
            await expect(drawer).not.toBeVisible();
          }
        });
      }
    }
  }
}

for (const [framework, port] of [['Vue', 5193], ['React', 5194]] as const) {
  test(`${framework} theme, anchors, pager, special demos and overlays`, async ({ page }, info) => {
    const vue = framework === 'Vue';
    const demo = vue ? '.sue-doc-demo-box' : '.docs-react-demo-box';
    const preview = vue ? '.sue-doc-demo-box-demo' : '.docs-react-demo-box-demo';
    await page.setViewportSize({ width: 1440, height: 1000 });
    await page.addInitScript(() => {
      if (localStorage.getItem('docs-appearance-initialized')) return;
      localStorage.setItem('docs-appearance-initialized', '1');
      localStorage.setItem('docs-react-dark', '0');
      localStorage.setItem('theme-mode', 'light');
      localStorage.setItem('dark-mode', 'false');
      localStorage.setItem('locale', 'zh-CN');
    });
    await page.goto(`http://127.0.0.1:${port}/components/layout-cn`);
    const compact = page.locator(`${demo}-compact`).first();
    await expect(compact.locator(preview)).toHaveCSS('padding', '0px');
    await expect(compact.locator(preview)).toHaveCSS('background-color', 'rgb(249, 249, 249)');
    const iframeCard = page.locator(`${demo}:has([class*="iframe"])`).first();
    await iframeCard.scrollIntoViewIfNeeded();
    const iframe = iframeCard.locator('iframe');
    await expect(iframe).toBeVisible();
    await expect(iframe.contentFrame().locator('.sue-layout').first()).toBeVisible();
    const themeButton = page.getByRole('button', { name: '切换主题', exact: true });
    if (vue) {
      await themeButton.hover();
      await page.getByRole('menuitem').filter({ hasText: '暗黑主题' }).click();
    }
    else await themeButton.click();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(iframe.contentFrame().locator('html')).toHaveAttribute('data-theme', 'dark');
    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

    await page.goto(`http://127.0.0.1:${port}/components/button-cn`);
    const tocLink = page.locator(vue ? '.sue-doc-main-section a' : '.docs-react-toc a').first();
    const hash = await tocLink.getAttribute('href');
    await tocLink.click();
    await expect(page).toHaveURL(new RegExp(`${hash}$`));
    await expect.poll(async () => page.locator(hash!).evaluate(el => Math.round(el.getBoundingClientRect().top))).toBeGreaterThanOrEqual(64);
    const pager = page.locator(vue ? '.sue-doc-main-section-pageTurning a' : '.docs-react-pager a').filter({ visible: true }).first();
    const next = await pager.getAttribute('href');
    await pager.click();
    await expect(page).toHaveURL(new RegExp(`${next}$`));

    await page.goto(`http://127.0.0.1:${port}/components/card-cn`);
    await expect(page.locator(`${demo}-simplify`).first()).toHaveCSS('border-top-width', '0px');
    await expect(page.locator(`${demo}-simplify ${preview}`).first()).toHaveCSS('padding', '0px');
    await page.goto(`http://127.0.0.1:${port}/components/modal-cn`);
    await page.locator(demo).first().getByRole('button', { name: 'Open Modal', exact: true }).click();
    await expect(page.getByRole('dialog').filter({ hasText: 'Basic Modal' })).toBeInViewport();
    await page.screenshot({ path: info.outputPath('modal-dark.png'), animations: 'disabled' });
    await page.getByRole('dialog').filter({ hasText: 'Basic Modal' }).getByRole('button', { name: 'Custom Close Button', exact: true }).click();
    await expect(page.getByRole('dialog').filter({ hasText: 'Basic Modal' })).not.toBeVisible();
    if (vue) {
      await page.getByRole('button', { name: 'RTL Switch Button' }).click();
      await expect(page.locator('.docs-site')).toHaveCSS('direction', 'rtl');
      await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1)).toBe(true);
      await page.screenshot({ path: info.outputPath('rtl-dark.png'), animations: 'disabled' });
    }
  });
}
