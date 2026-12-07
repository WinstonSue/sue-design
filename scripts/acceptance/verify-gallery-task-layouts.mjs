import assert from 'node:assert/strict';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const require = createRequire(new URL('../../packages/design-web-react/package.json', import.meta.url));
const { chromium } = require('@playwright/test');
const [base, output, screenshots] = process.argv.slice(2);
if (!base || !output) throw new Error('Usage: node verify-gallery-task-layouts.mjs <gallery URL> <report.json> [screenshots]');

const browser = await chromium.launch();
const report = { url: base, supportedViewports: [], checks: [], failures: [] };
const sizes = [[1354, 1345], [1440, 920], [1024, 768], [390, 844], [390, 640]];

async function box(locator) {
  const bounds = await locator.boundingBox();
  assert.ok(bounds, 'missing visible geometry: ' + locator);
  return { ...bounds, bottom: bounds.y + bounds.height, right: bounds.x + bounds.width };
}
function near(first, second, tolerance, description) {
  assert.ok(Math.abs(first - second) <= tolerance, description + ': ' + first + ' vs ' + second);
}
async function fillRemaining(main, surface) {
  const [workspace, panel] = await Promise.all([box(main), box(surface)]);
  const inset = await surface.locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " page ")][1]')
    .evaluate(el => Number.parseFloat(getComputedStyle(el).paddingBottom));
  near(panel.bottom + inset, workspace.bottom, 2, 'surface ends at workspace bottom after page inset');
  return panel;
}
async function stressScroller(content, scroller, fixedControl, page) {
  await content.evaluate(el => {
    const items = [...el.children];
    for (let i = 0; i < 7; i++) el.append(...items.map(item => item.cloneNode(true)));
  });
  assert.ok(await scroller.evaluate(el => el.scrollHeight > el.clientHeight + 40), 'expanded records overflow locally');
  const before = await box(fixedControl);
  await scroller.evaluate(el => { el.scrollTop = el.scrollHeight; });
  assert.ok(await scroller.evaluate(el => el.scrollTop > 0), 'record region scrolls');
  near((await box(fixedControl)).y, before.y, 1, 'toolbar stable while scrolling records');
  assert.equal(await page.evaluate(() => scrollY), 0);
}

try {
  for (const [width, height] of sizes) {
    for (const theme of ['light', 'dark']) {
      report.supportedViewports.push({ width, height, theme });
      const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
      const page = await context.newPage();
      page.setDefaultTimeout(3500);
      const errors = [];
      page.on('pageerror', error => errors.push(error.message));
      const main = page.locator('main');
      const go = async (scene, extra = {}) => {
        const url = new URL(base);
        url.search = new URLSearchParams({ page: scene, theme, ...extra });
        assert.ok((await page.goto(url.href))?.ok(), url.href);
        await main.getByRole('heading', { level: 1 }).waitFor();
      };
      const safe = async (scene, check) => {
        errors.length = 0;
        try {
          const geometry = await check();
          assert.deepEqual(errors, []);
          assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), 'horizontal document overflow');
          report.checks.push({ scene, width, height, theme, ...geometry });
        } catch (error) {
          report.failures.push({ scene, width, height, theme, message: error.message });
        }
      };
      const capture = async scene => {
        if (!screenshots || ![[1354, 1345], [390, 844]].some(([w, h]) => w === width && h === height)) return;
        await mkdir(screenshots, { recursive: true });
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: path.join(screenshots, scene + '-' + width + '-' + theme + '.png'), animations: 'disabled' });
      };
      const themeToggle = () => page.locator('.theme-toggle');
      const hasParam = (key, value) => page.waitForURL(url => url.searchParams.get(key) === value);
      const rowIds = () => main.locator('tbody tr td:first-child small').allTextContents();
      try {
        await safe('queue', async () => {
          await go('queue');
          const panel = await fillRemaining(main, main.locator('.list-panel'));
          const first = await box(main.locator('tbody tr').first());
          assert.equal(await main.locator('tbody tr').count(), 7);
          await capture('queue');
          await stressScroller(main.locator('tbody'), main.locator('.table-scroll'), main.locator('.table-tools'), page);
          near((await box(main.locator('tbody tr').first())).height, first.height, 1, 'row density as queue grows');
          return { surfaceBottom: panel.bottom, rowHeight: first.height };
        });

        await safe('inbox', async () => {
          await go('inbox');
          const panel = main.locator('.inbox-panel');
          const normal = await fillRemaining(main, panel);
          const heading = await box(main.getByRole('heading', { level: 1 }));
          const workspace = await box(main);
          const controls = panel.locator('.inbox-controls');
          near(normal.x, heading.x, 1, 'heading and panel leading edge');
          near(normal.x + normal.width / 2, workspace.x + workspace.width / 2, 1, 'inbox centered within main workspace');
          assert.ok((await box(controls)).y - normal.y <= 36, 'message controls begin near the top');
          assert.equal(await panel.locator('.messages li').count(), 3);
          await capture('inbox');
          const messages = panel.locator('.messages');
          await messages.evaluate(el => {
            const rows = [...el.children];
            for (let i = 0; i < 7; i++) el.append(...rows.map(row => row.cloneNode(true)));
          });
          const scroll = await messages.evaluate(el => {
            for (let item = el; item && !item.matches('main'); item = item.parentElement) {
              if (/auto|scroll/.test(getComputedStyle(item).overflowY) && item.scrollHeight > item.clientHeight) {
                item.scrollTop = item.scrollHeight;
                return item.scrollTop;
              }
            }
            return 0;
          });
          assert.ok(scroll > 0, 'long inbox scrolls within its message region');
          assert.equal(await page.evaluate(() => scrollY), 0);
          assert.ok((await box(controls)).y >= normal.y, 'inbox controls remain above scroll region');
          await go('inbox', { state: 'empty' });
          const empty = await fillRemaining(main, panel);
          assert.ok(await main.getByText('没有未读消息').isVisible());
          near(normal.x, empty.x, 1, 'empty inbox leading edge');
          near(normal.bottom, empty.bottom, 1, 'empty inbox shares the normal bottom edge');
          return { left: normal.x, panelWidth: normal.width, surfaceBottom: normal.bottom, expandedScrollTop: scroll };
        });

        await safe('list', async () => {
          await go('list');
          const panel = main.locator('.list-panel');
          const surface = await fillRemaining(main, panel);
          const footer = main.locator('.table-foot');
          const pager = footer.locator('nav, .sue-pagination').first();
          const [foot, pagination] = await Promise.all([box(footer), box(pager)]);
          near(foot.right, pagination.right, 1, 'pager aligned to the right');
          assert.ok(surface.bottom - foot.bottom >= 0 && surface.bottom - foot.bottom <= 32, 'footer along the bottom inset');
          const ids = await rowIds();
          assert.equal(ids.length, 6);
          await capture('list');
          for (const n of [2, 3]) {
            const item = pager.locator('[tabindex="0"][title="' + n + '"]');
            if (await item.count()) await item.press('Enter');
            else await pager.getByText(String(n), { exact: true }).press('Enter');
            await hasParam('listPage', String(n));
            const rows = await rowIds();
            assert.equal(rows.length, 6);
            ids.push(...rows);
            near((await box(footer)).bottom, foot.bottom, 1, 'footer stable across pages');
          }
          assert.equal(new Set(ids).size, 18);
          assert.equal(ids[6], 'PRJ-030');
          assert.equal(ids[12], 'PRJ-036');
          await page.reload();
          await main.locator('tbody tr').first().waitFor();
          assert.equal((await rowIds())[0], 'PRJ-036');
          await page.goBack();
          await hasParam('listPage', '2');
          await main.locator('tbody tr').first().waitFor();
          assert.equal((await rowIds())[0], 'PRJ-030');
          await themeToggle().click();
          await hasParam('listPage', '2');
          await main.locator('tbody tr').first().waitFor();
          assert.equal((await rowIds())[0], 'PRJ-030');
          await go('list', { listPage: '2' });
          assert.equal((await rowIds())[0], 'PRJ-030');
          return { surfaceBottom: surface.bottom, footerBottom: foot.bottom, rightGap: foot.right - pagination.right, pageRecords: ids };
        });

        await safe('canvas', async () => {
          await go('canvas');
          const surface = await fillRemaining(main, main.locator('.canvas-split'));
          const panel = await box(main.locator('.topology-panel'));
          const viewport = await box(main.locator('.topology-scroll'));
          const grid = await box(main.locator('.topology'));
          assert.ok(panel.bottom - viewport.bottom <= 32, 'canvas viewport fills its panel');
          near(viewport.bottom, grid.bottom, 3, 'actual grid fills the canvas viewport');
          const nodeHeight = (await box(main.locator('.selected-node'))).height;
          await capture('canvas');
          const properties = main.getByRole('heading', { name: '核对交付条款', exact: true });
          if (width > 760) {
            const sidebar = await box(properties.locator('xpath=ancestor::section[1]'));
            near(panel.y, sidebar.y, 2, 'properties and canvas share top');
            near(panel.bottom, sidebar.bottom, 2, 'properties and canvas share bottom');
          } else {
            assert.equal(await properties.isVisible(), false);
            const topology = main.locator('.topology-scroll');
            assert.ok(await topology.evaluate(el => el.scrollWidth > el.clientWidth), 'canvas scrolls horizontally within its own region');
            const switcher = main.getByRole('link', { name: /属性/ }).or(main.getByRole('button', { name: /属性/ }));
            await switcher.first().press('Enter');
            await hasParam('panel', 'properties');
            await properties.waitFor();
            assert.equal(await topology.isVisible(), false);
            await themeToggle().click();
            await hasParam('panel', 'properties');
            await properties.waitFor();
            await page.reload();
            await properties.waitFor();
            await go('canvas', { panel: 'properties' });
            await properties.waitFor();
            const back = main.getByRole('link', { name: /画布|工作流/ }).or(main.getByRole('button', { name: /画布|工作流/ }));
            await back.first().press('Enter');
            await topology.waitFor();
            near((await box(main.locator('.selected-node'))).height, nodeHeight, 1, 'selected node survives the panel switch');
          }
          return { surfaceBottom: surface.bottom, gridBottom: grid.bottom, nodeHeight };
        });

        await safe('conversation', async () => {
          await go('conversation');
          const composer = main.locator('.composer');
          const short = await box(composer);
          const input = await box(main.getByRole('textbox', { name: '输入消息' }));
          const surface = await fillRemaining(main, main.locator('.thread'));
          const reading = await box(main.locator('.thread-body'));
          await capture('conversation');
          assert.ok(input.width >= Math.min(940, surface.width - 66), 'shared reading column uses the available width: ' + input.width + ' within ' + surface.width);
          near(reading.x + reading.width / 2, input.x + input.width / 2, 2, 'history and input share their reading axis');
          near(short.bottom, surface.bottom, 2, 'composer anchored at the thread bottom');
          assert.ok(short.bottom <= height, 'composer reachable in the first viewport');
          await go('conversation', { state: 'long' });
          const history = main.getByRole('region', { name: '消息记录' });
          const long = await box(composer);
          near(short.bottom, long.bottom, 1, 'composer stable from short to long conversation');
          assert.ok(await history.evaluate(el => el.scrollHeight > el.clientHeight + 20), 'long history scrolls locally');
          await history.focus();
          await history.press('End');
          await page.waitForFunction(() => {
            const el = document.querySelector('.message-history');
            return el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
          });
          const after = await box(composer);
          near(after.y, long.y, 1, 'composer stable while scrolling history');
          const final = await box(history.locator('.source').last());
          const visibleHistory = await box(history);
          assert.ok(final.y >= visibleHistory.y - 1 && final.bottom <= visibleHistory.bottom + 1, 'last source visible at end');
          const code = history.locator('pre');
          if (width === 390) assert.ok(await code.evaluate(el => el.scrollWidth > el.clientWidth && /auto|scroll/.test(getComputedStyle(el).overflowX)), 'wide code scrolls within its own box');
          await history.focus();
          await history.press('Home');
          if (screenshots && width === 390 && height === 844) await capture('conversation-long');
          return { shortBottom: short.bottom, longBottom: long.bottom, composerShiftDuringScroll: after.y - long.y, inputWidth: input.width, readingWidth: reading.width };
        });
      } finally {
        await context.close();
      }
    }
  }
} finally {
  await browser.close();
  report.passed = !report.failures.length;
  await mkdir(path.dirname(output), { recursive: true });
  await writeFile(output, JSON.stringify(report, null, 2) + '\n');
}
console.log(JSON.stringify({ passed: report.passed, checks: report.checks.length, failures: report.failures }, null, 2));
if (!report.passed) process.exitCode = 1;
