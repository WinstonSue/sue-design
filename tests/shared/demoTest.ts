import { describe, expect, it } from 'vitest'

interface DemoTestOptions {
  skip?: string[]
}

export default function demoTest(component: string, _options: DemoTestOptions = {}) {
  describe(`${component} demos`, () => {
    it('has demo coverage placeholder', () => {
      expect(component).toBeTruthy()
    })
  })
}
