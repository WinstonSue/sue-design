import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import { ConfigProvider, Flex } from '../components/index'

describe('Flex container (Vue parity)', () => {
  it.each(['full', 'fixed', 'fill'] as const)('applies %s container class without DOM attr', (value) => {
    const { container } = render(
      <ConfigProvider>
        <Flex container={value}>test</Flex>
      </ConfigProvider>,
    )
    const flex = container.querySelector(`.sue-flex-container-${value}`)
    expect(flex).toBeTruthy()
    expect(flex).not.toHaveAttribute('container')
  })
})
