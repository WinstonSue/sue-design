import { fireEvent, render, waitFor } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'

import { ButtonGroup } from '../components/button'

describe('ButtonGroup.Confirm', () => {
  it('renders cancel and confirm buttons', () => {
    const { container } = render(<ButtonGroup.Confirm />)
    const buttons = container.querySelectorAll('button')
    expect(buttons).toHaveLength(2)
    expect(buttons[0].textContent?.replace(/\s/g, '')).toBe('取消')
    expect(buttons[1].textContent?.replace(/\s/g, '')).toBe('确定')
  })

  it('calls onCancel', () => {
    const onCancel = vi.fn()
    const { container } = render(<ButtonGroup.Confirm onCancel={onCancel} />)
    fireEvent.click(container.querySelectorAll('button')[0])
    expect(onCancel).toHaveBeenCalledTimes(1)
  })

  it('keeps confirm button loading while onConfirm promise is pending', async () => {
    let resolveConfirm!: () => void
    const onConfirm = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveConfirm = resolve
        }),
    )
    const { container } = render(<ButtonGroup.Confirm onConfirm={onConfirm} />)
    const confirmBtn = container.querySelectorAll('button')[1]
    fireEvent.click(confirmBtn)
    expect(onConfirm).toHaveBeenCalledTimes(1)
    await waitFor(() => {
      expect(confirmBtn.className).toMatch(/loading/)
    })
    resolveConfirm()
    await waitFor(() => {
      expect(confirmBtn.className).not.toMatch(/loading/)
    })
  })
})
