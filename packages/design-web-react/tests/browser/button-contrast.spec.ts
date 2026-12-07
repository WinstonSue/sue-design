import { expect, test, type Locator, type Page } from '@playwright/test'

import { primaryButtonColors } from '../../../../tests/shared/primary-button-theme'

async function readContrast(button: Locator) {
  const { foreground, background, pixels } = await button.evaluate((element) => {
    const label = document.createTreeWalker(element, NodeFilter.SHOW_TEXT, {
      acceptNode: (text) => text.textContent?.trim() ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP,
    }).nextNode()?.parentElement ?? element
    const foreground = getComputedStyle(label).color
    const background = getComputedStyle(element).backgroundColor
    const canvas = document.createElement('canvas')
    canvas.width = 2
    canvas.height = 1
    const context = canvas.getContext('2d')!
    const pixels = [foreground, background].map((color, index) => {
      context.fillStyle = color
      context.fillRect(index, 0, 1, 1)
      return [...context.getImageData(index, 0, 1, 1).data]
    })
    return { foreground, background, pixels }
  })

  const luminance = ([red, green, blue, alpha]: number[]) => {
    expect(alpha, 'Primary button colors should be opaque').toBe(255)
    const [r, g, b] = [red, green, blue].map((value) => {
      const channel = value / 255
      return channel <= 0.04045 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4
    })
    return 0.2126 * r + 0.7152 * g + 0.0722 * b
  }
  const [lighter, darker] = pixels.map(luminance).sort((first, second) => second - first)
  return {
    foreground,
    background,
    foregroundChannels: pixels[0].slice(0, 3),
    backgroundChannels: pixels[1].slice(0, 3),
    ratio: (lighter + 0.05) / (darker + 0.05),
  }
}

async function captureButtonStates(page: Page, url: URL) {
  await page.goto(url.toString())
  // Sample the settled color of each pseudo-state without a transition delay.
  await page.addStyleTag({ content: 'button { transition: none !important; }' })

  const button = page.getByRole('button', { name: 'Primary action' })
  await page.mouse.move(0, 0)
  expect(await button.evaluate((element) => element.matches(':hover, :active'))).toBe(false)
  const normal = await readContrast(button)
  await button.hover()
  expect(await button.evaluate((element) => element.matches(':hover'))).toBe(true)
  const hover = await readContrast(button)
  await page.mouse.down()
  expect(await button.evaluate((element) => element.matches(':active'))).toBe(true)
  const pressed = await readContrast(button)
  await page.mouse.up()

  return { normal, hover, pressed }
}

for (const framework of ['React', 'Vue']) {
  test.describe(framework, () => {
    const getButtonUrl = (baseURL?: string) => {
      const url = new URL('/index.html?demo=primary-button', baseURL)
      if (framework === 'Vue') url.port = String(Number(url.port) + 1)
      return url
    }

    for (const appearance of ['light', 'dark']) {
      test(`${appearance} primary Button text meets WCAG AA`, async ({ page, baseURL }, testInfo) => {
        const url = getButtonUrl(baseURL)
        url.searchParams.set('appearance', appearance)
        const states = await captureButtonStates(page, url)

        await testInfo.attach('computed contrast', {
          body: JSON.stringify(states, null, 2),
          contentType: 'application/json',
        })
        for (const [state, { background, foreground, ratio }] of Object.entries(states)) {
          expect.soft(ratio, `${state}: ${foreground} on ${background} (${ratio.toFixed(2)}:1)`)
            .toBeGreaterThanOrEqual(4.5)
        }
      })
    }

    test('primary Button preserves explicit brand theme tokens', async ({ page, baseURL }) => {
      const url = getButtonUrl(baseURL)
      url.searchParams.set('brand', 'true')
      const states = await captureButtonStates(page, url)

      for (const state of ['normal', 'hover', 'pressed'] as const) {
        expect(states[state], state).toMatchObject({
          foregroundChannels: primaryButtonColors.foreground,
          backgroundChannels: primaryButtonColors[state],
        })
      }
    })
  })
}
