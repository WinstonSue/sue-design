import assert from 'node:assert/strict';
import { verifyLayout } from './verify-style-gallery-layout.mjs';
import { mkdir, writeFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../..', import.meta.url));
const require = createRequire(path.join(root, 'packages/design-web-react/package.json'));
const { chromium } = require('@playwright/test');
const baseUrl = process.argv[2] ?? 'http://127.0.0.1:4184/';
const output = process.argv[3];
const cases = {
  login: ['default'],
  overview: ['default', 'busy'],
  list: ['default', 'short', 'all', 'empty', 'error'],
  wizard: ['default', 'review', 'success'],
  settings: ['default'],
  inbox: ['default', 'empty', 'queue'],
  detail: ['default'],
  conversation: ['default', 'long', 'embedded', 'embedded-long'],
  run: ['running', 'expanded', 'confirmation', 'risk', 'expired', 'failed', 'complete'],
  artifact: ['document', 'code', 'table'],
  queue: ['default'],
  canvas: ['default'],
  'museum-ocr': ['default'],
};

async function measureResultMark(preview) {
  const icon = preview.locator('.result-symbol svg');
  const box = await icon.boundingBox();
  const options = { animations: 'disabled', scale: 'css' };
  const painted = await icon.screenshot(options);
  const background = await icon.screenshot({
    ...options,
    style: '.result-symbol svg { opacity: 0 !important }',
  });
  const mark = await icon.evaluate(async (_svg, encoded) => {
    const images = await Promise.all(encoded.map(async screenshot => {
      const image = new Image();
      image.src = 'data:image/png;base64,' + screenshot;
      await image.decode();
      return image;
    }));
    const [foreground, background] = images;
    const { width, height } = foreground;
    const canvas = document.createElement('canvas');
    Object.assign(canvas, { width, height });
    const context = canvas.getContext('2d', { willReadFrequently: true });
    const pixelsOf = image => {
      context.clearRect(0, 0, width, height);
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, width, height).data;
    };
    const actualPixels = pixelsOf(foreground);
    const backgroundPixels = pixelsOf(background);

    // Compare browser pixels with the same icon hidden to isolate the visible mark.
    let left = width;
    let right = -1;
    let top = height;
    let bottom = -1;
    for (let y = 0; y < height; y++) {
      for (let x = 0; x < width; x++) {
        const offset = (y * width + x) * 4;
        const difference = [0, 1, 2].reduce((total, i) => total + Math.abs(actualPixels[offset + i] - backgroundPixels[offset + i]), 0);
        if (difference < 48) continue;
        left = Math.min(left, x);
        right = Math.max(right, x);
        top = Math.min(top, y);
        bottom = Math.max(bottom, y);
      }
    }

    return {
      paintedWidth: Math.max(0, right - left + 1),
      paintedHeight: Math.max(0, bottom - top + 1),
    };
  }, [painted, background].map(image => image.toString('base64')));
  return { width: box.width, height: box.height, ...mark };
}

async function measureActionCounts(preview) {
  return preview.locator('.count-menu .sue-badge-count').evaluateAll(badges => badges.map(badge => {
    const tolerance = 0.5;
    const rect = badge.getBoundingClientRect();
    const label = badge.closest('.sue-menu-item').querySelector('.count-label');
    const range = document.createRange();
    range.selectNodeContents(badge.querySelector('bdi') ?? badge);
    const glyphs = [...range.getClientRects()].filter(({ width, height }) => width > 0 && height > 0);
    const digitsFit = glyphs.length > 0 && glyphs.every(glyph => (
      glyph.left >= rect.left - tolerance && glyph.right <= rect.right + tolerance
      && glyph.top >= rect.top - tolerance && glyph.bottom <= rect.bottom + tolerance
    ));
    const labelEnd = label.getBoundingClientRect().right;

    // Sue Badge uses a zero-offset box shadow for its outer ring.
    const shadow = getComputedStyle(badge).boxShadow.match(/-?[\d.]+px/g);
    const ring = Number.parseFloat(shadow?.[3]) || 0;
    let ringClearance = Math.min(
      rect.left - ring,
      window.innerWidth - rect.right - ring,
      rect.top - ring,
      window.innerHeight - rect.bottom - ring,
    );
    for (let ancestor = badge.parentElement; ancestor; ancestor = ancestor.parentElement) {
      const { overflowX, overflowY } = getComputedStyle(ancestor);
      const clip = ancestor.getBoundingClientRect();
      const clipLeft = clip.left + ancestor.clientLeft;
      const clipTop = clip.top + ancestor.clientTop;
      if (overflowX !== 'visible') {
        const clipRight = clipLeft + ancestor.clientWidth;
        ringClearance = Math.min(ringClearance, rect.left - ring - clipLeft, clipRight - rect.right - ring);
      }
      if (overflowY !== 'visible') {
        const clipBottom = clipTop + ancestor.clientHeight;
        ringClearance = Math.min(ringClearance, rect.top - ring - clipTop, clipBottom - rect.bottom - ring);
      }
    }

    return {
      text: badge.textContent.trim(),
      digitsFit,
      ellipsized: label.scrollWidth > label.clientWidth && getComputedStyle(label).textOverflow === 'ellipsis',
      titleGap: rect.left - ring - labelEnd,
      ring,
      ringClearance,
    };
  }));
}

async function verifyDecisionOrder(page, completedCount, name) {
  const decision = page.locator('.confirmation');
  await decision.waitFor();
  const completedSteps = page.locator('.timeline li').filter({ has: page.locator('.timeline-done') });
  assert.equal(await completedSteps.count(), completedCount, `${name} includes ${completedCount} completed steps`);

  const decisionBox = await decision.boundingBox();
  const historyBox = await (completedCount > 2 ? completedSteps.first() : completedSteps.last()).boundingBox();
  assert.ok(decisionBox && historyBox, `${name} shows the decision and history`);
  const decisionBottom = decisionBox.y + decisionBox.height;
  if (completedCount > 2) {
    assert.ok(decisionBottom <= historyBox.y + 1, `${name} places the decision before extensive history`);
  } else {
    assert.ok(decisionBox.y >= historyBox.y + historyBox.height - 1, `${name} keeps short chronological history ahead of the decision`);
  }
  assert.ok(decisionBox.y >= 0 && decisionBottom <= page.viewportSize().height, `${name} keeps the pending decision in the first view`);
}

const browser = await chromium.launch();
const report = [];
const layout = [];
try {
  for (const width of [1440, 1024, 390]) {
    for (const theme of ['light', 'dark']) {
      const context = await browser.newContext({
        viewport: { width, height: 920 },
        deviceScaleFactor: 1,
        reducedMotion: 'reduce',
      });
      const page = await context.newPage();
      page.setDefaultTimeout(8_000);
      const pageErrors = [];
      const headingPositions = [];
      page.on('pageerror', error => pageErrors.push(error.message));
      if (new URL(baseUrl).protocol === 'file:') {
        page.on('request', request => {
          if (/^https?:/.test(request.url())) pageErrors.push('Offline gallery requested ' + request.url());
        });
      }
      try {
        for (const [scenario, states] of Object.entries(cases)) {
          for (const state of states) {
            const url = new URL(baseUrl);
            url.search = new URLSearchParams({ page: scenario, state, theme });
            const name = `${scenario}-${state}-${width}-${theme}`;
            const response = await page.goto(url.href);
            assert.ok(response?.ok(), `${name} is reachable`);
            await page.locator(`[data-gallery-page="${scenario}"][data-gallery-state="${state}"][data-theme="${theme}"]`).waitFor();
            const preview = page.locator('[data-preview-region]');
            await preview.waitFor();
            const heading = preview.getByRole('heading', { level: 1 });
            assert.equal(await heading.count(), 1, `${name} has one primary heading in the sample`);
            const rules = await page.locator('[data-gallery-rules]').textContent();
            assert.match(rules ?? '', /\b(?:page|pattern|global)\.[\w.-]+/, `${name} identifies its rules`);
            const geometry = await preview.evaluate(element => ({
              viewport: document.documentElement.clientWidth,
              document: document.documentElement.scrollWidth,
              preview: [element.clientWidth, element.scrollWidth],
              background: getComputedStyle(element).backgroundColor,
            }));
            assert.ok(geometry.document <= geometry.viewport + 1, `${name} document overflow: ${geometry.document}`);
            assert.ok(geometry.preview[1] <= geometry.preview[0] + 1, `${name} sample overflow: ${geometry.preview.join('/')}`);

            if (state === 'default' && ['overview', 'list', 'settings'].includes(scenario)) {
              headingPositions.push((await heading.boundingBox()).x);
            }
            const details = {};
            if (scenario === 'wizard' && state === 'success') {
              const check = await measureResultMark(preview);
              assert.ok(Math.abs(check.width - 40) <= 1 && Math.abs(check.height - 40) <= 1, `${name} renders a 40 px SVG`);
              assert.ok(check.paintedWidth >= 28 && check.paintedHeight >= 20, `${name} renders a full-size mark: ${JSON.stringify(check)}`);
              assert.equal(await preview.locator('[aria-current="step"]').count(), 0, `${name} has no in-progress step at completion`);
              details.resultMark = check;
            }
            const inboxNavigation = page.locator('.shell-nav a').filter({ hasText: /^消息中心$/ });
            assert.equal(await inboxNavigation.count(), scenario === 'login' ? 0 : 1, `${name} keeps the ordinary inbox entry unadorned`);
            assert.equal(await inboxNavigation.locator('.sue-badge').count(), 0, `${name} keeps the ordinary inbox entry free of badges`);
            if (scenario === 'inbox' && state === 'queue') {
              const zero = preview.getByRole('menuitem', { name: '待我核对的团队交付记录', exact: true });
              assert.ok(await zero.isVisible(), `${name} has a zero-count fixture`);
              assert.equal(await zero.locator('.sue-badge-count').count(), 0, `${name} hides the default zero count`);
              const counts = await measureActionCounts(preview);
              assert.deepEqual(counts.map(({ text: count }) => count), ['1', '10', '99+'], `${name} shows all actionable counts`);
              assert.ok(counts.some(({ ellipsized }) => ellipsized), `${name} exercises a truncated title`);
              for (const count of counts) {
                assert.ok(count.digitsFit && count.titleGap >= 0 && count.ringClearance >= -0.5, `${name} keeps the count and ring clear: ${JSON.stringify(count)}`);
              }
              details.actionCounts = counts;
            }
            if (scenario === 'artifact' && width === 390) {
              assert.ok(await preview.locator('.artifact-content').isVisible(), `${name} prioritizes the supplied current artifact`);
              assert.equal(await preview.locator('.artifact-activity').isVisible(), false, name);
            }
            if (scenario === 'run' && ['confirmation', 'risk', 'expired'].includes(state)) {
              const decision = preview.locator('.confirmation');
              assert.ok(await decision.getByText('交付资料核对记录.md', { exact: true }).isVisible(), `${name} identifies the affected file`);
              assert.equal(await decision.getByRole('button').count(), state === 'expired' ? 0 : 2, `${name} presents the actions for its state`);
              if (state !== 'expired') await verifyDecisionOrder(page, 2, name);
            }
            if (scenario === 'queue') {
              const contrast = await preview.locator('.status-tag:is(.status-waiting, .status-running, .status-done, .status-failed)').evaluateAll(tags => {
                const luminance = color => color.match(/\d+/g).slice(0, 3).map(value => {
                  const channel = Number(value) / 255;
                  return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4;
                }).reduce((total, channel, i) => total + channel * [0.2126, 0.7152, 0.0722][i], 0);
                return tags.map(tag => {
                  const { color, backgroundColor } = getComputedStyle(tag);
                  const foreground = luminance(color);
                  const background = luminance(backgroundColor);
                  return [tag.textContent.trim(), (Math.max(foreground, background) + 0.05) / (Math.min(foreground, background) + 0.05)];
                });
              });
              assert.ok(contrast.length >= 4 && contrast.every(([, ratio]) => ratio >= 4.5), `${name} status text contrast: ${JSON.stringify(contrast)}`);
            }
            assert.deepEqual(pageErrors, [], name);
            report.push({ scenario, state, width, theme, rules: rules.trim(), ...geometry, ...details });
            if (output && (width === 1440 || width === 390)) {
              await mkdir(output, { recursive: true });
              await page.screenshot({ path: path.join(output, `${name}.png`), animations: 'disabled', fullPage: true });
            }
          }
        }
        assert.ok(Math.max(...headingPositions) - Math.min(...headingPositions) <= 1, `Shared heading grid at ${width} px / ${theme}: ${headingPositions.join(', ')}`);
        const longRunUrl = new URL(baseUrl);
        longRunUrl.search = new URLSearchParams({ page: 'run', state: 'confirmation', history: 'long', frame: 'clean', theme });
        await page.goto(longRunUrl.href);
        await verifyDecisionOrder(page, 8, `run-confirmation-long-${width}-${theme}`);
        if (width === 390) {
          const url = new URL(baseUrl);
          url.search = new URLSearchParams({ page: 'artifact', state: 'document', panel: 'activity', theme });
          await page.goto(url.href);
          const activity = page.locator('[data-mobile-panel="activity"] .artifact-activity');
          await activity.waitFor();
          assert.equal(await page.locator('.artifact-content').isVisible(), false, `Only the requested work area shows at ${width} px / ${theme}`);
        }
        layout.push(await verifyLayout(page, baseUrl, theme, width));
        assert.deepEqual(pageErrors, [], `interactive checks at ${width} / ${theme}`);
      } finally {
        await context.close();
      }
    }
  }
  if (output) await writeFile(path.join(output, 'gallery-verification.json'), JSON.stringify(report, null, 2) + '\n');
  if (output) await writeFile(path.join(output, 'layout-verification.json'), JSON.stringify(layout, null, 2) + '\n');
  console.log(`Verified ${report.length} sample views, six long-history confirmation layouts and ${layout.length} interactive layout suites.`);
} finally {
  await browser.close();
}
