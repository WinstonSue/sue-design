import assert from 'node:assert/strict';

export async function verifyLayout(page, base, theme, width) {
  const go = async (scenario, state = 'default') => {
    const url = new URL(base);
    url.search = new URLSearchParams({ page: scenario, theme, state, frame: 'clean' });
    await page.goto(url.href);
    await page.locator(`[data-gallery-page="${scenario}"][data-gallery-state="${state}"]`).waitFor();
  };
  const rect = async selector => {
    const box = await page.locator(selector).first().boundingBox();
    assert.ok(box, selector + ' must be visible');
    return box;
  };
  const previous = page.viewportSize();
  const height = width === 390 ? 640 : width === 1024 ? 768 : 920;
  await page.setViewportSize({ width, height });
  try {
    const chat = {};
    for (const [short, long] of [['default', 'long'], ['embedded', 'embedded-long']]) {
      await go('conversation', short);
      const start = await rect('.composer');
      await go('conversation', long);
      const history = page.getByRole('region', { name: '消息记录' });
      const top = await rect('.composer');
      const frame = await rect(short === 'embedded' ? '.embedded-chat' : '.thread');
      assert.ok(Math.abs(start.y - top.y) <= 1, `${short} anchored across histories`);
      assert.ok(Math.abs(top.y + top.height - frame.y - frame.height) <= 2, `${short} composer fills its own bottom edge`);
      if (short === 'default') {
        assert.ok(top.y >= 0 && top.y + top.height <= height, 'composer is in the first viewport');
        assert.ok(await page.evaluate(() => document.documentElement.scrollHeight <= innerHeight + 1), 'standalone chat fits the viewport');
      }
      assert.ok(await history.evaluate(el => el.scrollHeight > el.clientHeight + 20), `${long} actually overflows`);
      await history.focus();
      const documentTop = await page.evaluate(() => scrollY);
      const before = await rect('.composer');
      await history.press('End');
      await page.waitForFunction(() => {
        const el = document.querySelector('.message-history');
        return el.scrollTop + el.clientHeight >= el.scrollHeight - 2;
      });
      const end = await rect('.composer');
      assert.ok(Math.abs(end.y - before.y) <= 1, `${long} preserves composer position while scrolling`);
      assert.ok(Math.abs(await page.evaluate(() => scrollY) - documentTop) <= 1, 'history owns the scroll');
      const finalSource = await rect('.message-history .source:last-child');
      assert.ok(finalSource.y + finalSource.height <= end.y + 1, 'final source clears the composer');
      await page.getByRole('textbox', { name: '输入消息' }).fill('请保留两处原文出处。');
      await page.getByRole('button', { name: '发送' }).click();
      assert.equal(await history.locator('.sent-message').innerText(), '请保留两处原文出处。');
      chat[short] = { shortComposerY: start.y, longComposerY: top.y, composerYBeforeHistoryScroll: before.y, composerYAfterHistoryScroll: end.y, historyScroll: await history.evaluate(el => el.scrollTop) };
    }

    await go('list', 'short');
    const surface = await rect('.list-panel');
    const workspace = await rect('.app-content');
    const [listLeftInset, listRightInset] = await page.locator('.list-page').evaluate(el => {
      const { paddingLeft, paddingRight } = getComputedStyle(el);
      return [parseFloat(paddingLeft), parseFloat(paddingRight)];
    });
    assert.ok(Math.abs(surface.x - (workspace.x + listLeftInset)) <= 1, 'list starts at the workspace grid');
    assert.ok(Math.abs((surface.x + surface.width) - (workspace.x + workspace.width - listRightInset)) <= 1, 'list ends at the workspace grid');
    const shortTable = await rect('.list-panel table');
    const shortRow = await rect('tbody tr');
    assert.equal(await page.locator('tbody tr').count(), 3);
    assert.ok(surface.y + surface.height >= height - 20, 'primary list surface fills its workspace');
    assert.ok(shortTable.y + shortTable.height < surface.y + surface.height - 40, 'short table leaves space outside its rows');
    await go('list', 'all');
    const longRow = await rect('tbody tr');
    assert.ok(Math.abs(shortRow.height - longRow.height) <= 1, 'record count leaves row density stable');
    assert.equal(await page.locator('tbody tr').count(), 18);
    const rows = page.getByRole('region', { name: '项目记录' });
    assert.ok(await rows.evaluate(el => el.scrollHeight > el.clientHeight), 'full list has an independent scroll');
    await rows.focus();
    await rows.press('End');
    await page.waitForFunction(() => document.querySelector('.list-panel .table-scroll').scrollTop > 0);
    assert.ok(await page.evaluate(() => scrollY <= 1), 'scrolling the data leaves the page in place');

    await go('inbox');
    const inbox = await rect('.inbox-panel');
    const inboxWorkspace = await rect('.app-content');
    assert.ok(Math.abs((inbox.x + inbox.width / 2) - (inboxWorkspace.x + inboxWorkspace.width / 2)) <= 1, 'inbox is centered in its workspace');
    if (width === 1440) {
      assert.ok(inbox.width < surface.width - 1, 'wide inbox uses a reading width within the workspace');
    }

    for (const scenario of ['wizard', 'settings']) {
      await go(scenario);
      const main = await rect('.page');
      const form = await rect('.narrow');
      assert.ok(Math.abs((main.x + main.width / 2) - (form.x + form.width / 2)) <= 1, 'standalone form aligns with the work area center');
    }

    const due = [];
    for (const state of ['default', 'busy']) {
      await go('overview', state);
      due.push(await rect('.focus-core h2'));
      assert.ok((await page.locator('.focus-core h2').innerText()).includes('项今天到期'));
      assert.equal(await page.locator('.compact-row').count(), 3, 'recent list remains a preview as volume grows');
      const task = page.getByRole('link', { name: '核对供应商入驻资料' });
      const taskBox = await task.boundingBox();
      assert.ok(taskBox.y + taskBox.height <= height, 'today’s action stays in the first view');
      await task.focus();
      await task.press('Enter');
      await page.locator('[data-gallery-page="run"] .confirmation').waitFor();
      await page.goBack();
      const activity = page.locator('summary', { hasText: '项目活动记录' });
      await activity.press('Enter');
      assert.ok(await page.getByText('华东履约复盘增加了交付节点').isVisible());
      await activity.press('Enter');
      assert.equal(await page.getByText('华东履约复盘增加了交付节点').isVisible(), false);
      await page.getByRole('link', { name: '全部项目', exact: true }).click();
      await page.locator('[data-gallery-page="list"] tbody tr').first().waitFor();
      assert.equal(await page.locator('tbody tr').count(), state === 'busy' ? 18 : 6);
    }
    assert.deepEqual(due[0], due[1], 'additional records preserve the current decision area');

    await go('overview', 'busy');
    const overviewCards = () => Promise.all([rect('.overview-focus'), rect('.overview-chart')]);
    const before = await overviewCards();
    await page.locator('.overview-chart').evaluate(card => {
      const notice = document.createElement('p');
      notice.textContent = '部分地区的交付记录仍待核对，本周统计会在核对完成后更新。'.repeat(12);
      card.append(notice);
    });
    const after = await overviewCards();
    assert.ok(after[1].height > before[1].height + 1, 'the notice increases the chart card height');
    for (const [focus, chart] of [before, after]) {
      if (width === 390) {
        assert.ok(chart.y >= focus.y + focus.height - 1, 'the chart follows the focus card in a single column');
      } else {
        assert.ok(chart.x >= focus.x + focus.width - 1, 'the chart sits beside the focus card');
        assert.ok(Math.abs(chart.y - focus.y) <= 1, 'overview card top edges align');
        assert.ok(Math.abs((chart.y + chart.height) - (focus.y + focus.height)) <= 1, 'overview card bottom edges align');
      }
    }
    if (width === 390) {
      assert.ok(Math.abs(after[0].height - before[0].height) <= 1, 'the other stacked card retains its height');
    }

    await go('museum-ocr');
    for (const cell of await page.locator('.comparison tbody tr').all()) {
      const box = await cell.boundingBox();
      assert.ok(box.y >= 0 && box.y + box.height <= height, 'both OCR differences fit in view');
    }
    assert.ok(await page.getByText('当前审阅 · OCR 修订稿 v2').isVisible());
    const decision = await rect('.museum-task'), source = await rect('.museum-source');
    assert.ok(width === 390 ? source.y >= decision.y + decision.height - 1 : source.x >= decision.x + decision.width, 'source pairs with the review form');
    const disclosure = page.locator('.history-disclosure summary', { hasText: '已完成记录' });
    await disclosure.press('Enter');
    assert.equal(await page.locator('.museum-secondary details[open] li').count(), 8);
    await page.getByRole('button', { name: '返回当前校对' }).press('Enter');
    assert.equal(await page.locator('.museum-secondary details[open]').count(), 0);
    assert.equal(await page.evaluate(() => document.activeElement.id), 'current-corrections');
    await page.getByRole('button', { name: '确认修订', exact: true }).press('Enter');
    assert.equal(await page.getByRole('status').innerText(), '两处修订已提交馆藏编辑组。');
    return {
      width, height, theme, chat,
      listSurfaceWidth: surface.width, inboxWidth: inbox.width,
      listSurfaceBottom: surface.y + surface.height, shortRowHeight: shortRow.height, fullRowHeight: longRow.height,
      overviewCardHeights: { before: before.map(card => card.height), after: after.map(card => card.height) },
    };
  } finally {
    await page.setViewportSize(previous);
  }
}
