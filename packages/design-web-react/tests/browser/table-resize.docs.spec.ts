import { test, expect, type Locator, type Page } from '@playwright/test';

async function measure(section: Locator) {
  return section.evaluate(element => {
    const wrapper = element.querySelector('.sue-table-wrapper')!;
    const cells = Array.from(wrapper.querySelectorAll<HTMLElement>('thead th[data-column-resize-id]'));
    return cells.map(cell => ({ id: cell.dataset.columnResizeId!, width: cell.getBoundingClientRect().width, left: cell.getBoundingClientRect().left }));
  });
}
async function drag(page: Page, handle: Locator, delta: number) {
  await handle.evaluate(element => element.scrollIntoView({ block: 'center', inline: 'nearest' }));
  const rect = await handle.boundingBox();
  if (!rect) throw new Error('Resize handle is not visible');
  const x = rect.x + rect.width / 2;
  const y = rect.y + Math.min(rect.height / 2, 20);
  await page.mouse.move(x, y);
  await page.mouse.down();
  await page.mouse.move(x + delta, y, { steps: 8 });
  await page.mouse.up();
}
async function aligned(section: Locator, virtual = false) {
  const errors = await section.evaluate((element, isVirtual) => {
    const wrapper = element.querySelector('.sue-table-wrapper')!;
    const columns = Array.from(wrapper.querySelectorAll<HTMLElement>('thead th[data-column-resize-id], thead th[data-column-resize-internal]'));
    const row = isVirtual
      ? wrapper.querySelector('.sue-table-tbody-virtual .sue-table-row')
      : wrapper.querySelector('tbody tr:not(.sue-table-measure-row)');
    if (!row) throw new Error('Rendered body row is missing');
    const body = Array.from(row.querySelectorAll<HTMLElement>('.sue-table-cell'));
    return columns.map((header, index) => {
      const h = header.getBoundingClientRect();
      const b = body[index].getBoundingClientRect();
      const span = Number(body[index].getAttribute('colspan') || 1);
      const expectedWidth = columns.slice(index, index + span).reduce((sum, column) => sum + column.getBoundingClientRect().width, 0);
      return { title: header.textContent, error: Math.max(Math.abs(expectedWidth - b.width), Math.abs(h.left - b.left)) };
    });
  }, virtual);
  expect(errors.every(item => item.error <= 1), JSON.stringify(errors)).toBeTruthy();
}

for (const [framework, port] of [['Vue', 5183], ['React', 5184]] as const) {
  test(`${framework} docs: measured widths, whitespace, scrolling and keyboard`, async ({ page }) => {
    await page.goto(`http://127.0.0.1:${port}/components/table-cn`);
    const section = page.locator('#table-demo-resizable-column');
    await expect(section.locator('.sue-table-column-resize-handle')).toHaveCount(4);
    await aligned(section);
    const before = await measure(section);
    await drag(page, section.locator('.sue-table-column-resize-handle').first(), 35);
    await expect.poll(async () => (await measure(section))[0].width).toBeCloseTo(before[0].width + 35, 0);
    const after = await measure(section);
    for (let index = 1; index < before.length; index++) expect(Math.abs(after[index].width - before[index].width)).toBeLessThanOrEqual(1);
    await aligned(section);
    // Clamp the adjustable columns down, keeping the disabled Type column intact.
    for (const handle of await section.locator('.sue-table-column-resize-handle').all()) {
      await handle.focus();
      for (let count = 0; count < 12; count++) await page.keyboard.press('Shift+ArrowLeft');
    }
    const blankSpace = await section.evaluate(element => {
      const viewport = element.querySelector<HTMLElement>('.sue-table-content, .sue-table-body')!;
      return viewport.clientWidth - viewport.querySelector('table')!.getBoundingClientRect().width;
    });
    expect(blankSpace).toBeGreaterThan(20);
    await aligned(section);
    const handle = section.locator('.sue-table-column-resize-handle').nth(1);
    await handle.focus();
    for (let count = 0; count < 30; count++) await page.keyboard.press('Shift+ArrowRight');
    const overflow = await section.evaluate(element => {
      const viewport = element.querySelector<HTMLElement>('.sue-table-content, .sue-table-body')!;
      viewport.scrollLeft = 150;
      return { range: viewport.scrollWidth - viewport.clientWidth, scroll: viewport.scrollLeft };
    });
    expect(overflow.range).toBeGreaterThan(100);
    expect(overflow.scroll).toBeGreaterThan(0);
    await aligned(section);
  });

  test(`${framework} docs: grouped virtual and fixed columns remain aligned`, async ({ page }) => {
    await page.goto(`http://127.0.0.1:${port}/components/table-cn`);
    const section = page.locator('#table-demo-virtual-list');
    await expect(section.locator('.sue-table-column-resize-handle').first()).toBeVisible();
    await section.scrollIntoViewIfNeeded();
    const before = await measure(section);
    await drag(page, section.locator('.sue-table-column-resize-handle').first(), 35);
    await expect.poll(async () => (await measure(section))[0].width).toBeCloseTo(before[0].width + 35, 0);
    const after = await measure(section);
    for (let index = 1; index < before.length; index++) expect(Math.abs(after[index].width - before[index].width)).toBeLessThanOrEqual(1);
    await aligned(section, true);
    const header = section.locator('.sue-table-header');
    const body = section.locator('.sue-table-tbody-virtual');
    await body.hover();
    await page.mouse.wheel(200, 0);
    await expect.poll(async () => header.evaluate(element => Math.abs(element.scrollLeft))).toBeGreaterThan(0);
    await expect(header).toBeVisible();
    await aligned(section, true);
  });
}
