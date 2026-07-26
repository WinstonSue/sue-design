import { render } from '@testing-library/react'
import { describe, expect, it } from 'vitest'

import {
  Button,
  ButtonGroup,
  ButtonLoading,
  ConfigProvider,
  EditableText,
  Input,
  Select,
} from '../components/index'

describe('core component smoke (Vue parity exports)', () => {
  it('renders Button with yc prefix', () => {
    const { container } = render(
      <ConfigProvider>
        <Button type="primary">OK</Button>
      </ConfigProvider>,
    )
    expect(container.querySelector('.sue-btn')).toBeTruthy()
  })

  it('renders Input and Select with yc prefix', () => {
    const { container } = render(
      <ConfigProvider>
        <Input />
        <Select options={[{ value: 'a', label: 'A' }]} />
      </ConfigProvider>,
    )
    expect(container.querySelector('.sue-input')).toBeTruthy()
    expect(container.querySelector('.sue-select')).toBeTruthy()
  })

  it('exposes Ylib Button helpers and EditableText', () => {
    expect(ButtonGroup.Confirm).toBeTruthy()
    expect(ButtonLoading).toBeTruthy()
    const { container } = render(
      <ConfigProvider>
        <EditableText>text</EditableText>
        <ButtonLoading>load</ButtonLoading>
      </ConfigProvider>,
    )
    expect(container.querySelector('.sue-typography')).toBeTruthy()
    expect(container.querySelector('.sue-btn')).toBeTruthy()
  })
})
