import { afterEach, vi } from 'vitest'

afterEach(async () => {
  document.body.innerHTML = ''
  await Promise.resolve()
  vi.clearAllMocks()
})
