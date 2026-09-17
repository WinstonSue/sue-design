import { fireEvent, render, waitFor } from '@testing-library/react'
import { beforeAll, describe, expect, it, vi } from 'vitest'

import { ContextMenu } from '../components/index'

beforeAll(() => {
  globalThis.ResizeObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  }
})

const items = [
  { key: '1', label: 'Item 1' },
  { key: '2', label: 'Item 2' },
]

function isDropdownOpen() {
  const el = document.querySelector<HTMLElement>('.sue-dropdown')
  if (!el)
    return false
  if (el.classList.contains('sue-dropdown-hidden'))
    return false
  return getComputedStyle(el).display !== 'none'
}

describe('ContextMenu', () => {
  it('opens on contextmenu', async () => {
    const onOpenChange = vi.fn()
    const { getByText } = render(
      <ContextMenu
        menu={{ items }}
        mouseEnterDelay={0}
        mouseLeaveDelay={0}
        onOpenChange={onOpenChange}
      >
        <span>trigger</span>
      </ContextMenu>,
    )

    fireEvent.contextMenu(getByText('trigger'))

    await waitFor(() => {
      expect(onOpenChange).toHaveBeenCalledWith(true, { source: 'trigger' })
    })
  })

  it('does not open on hover or click', async () => {
    const onOpenChange = vi.fn()
    const { getByText } = render(
      <ContextMenu
        menu={{ items }}
        mouseEnterDelay={0}
        mouseLeaveDelay={0}
        onOpenChange={onOpenChange}
      >
        <span>trigger</span>
      </ContextMenu>,
    )

    const trigger = getByText('trigger')
    fireEvent.mouseEnter(trigger)
    fireEvent.click(trigger)

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(isDropdownOpen()).toBe(false)
  })

  it('does not open when disabled', async () => {
    const onOpenChange = vi.fn()
    const { getByText } = render(
      <ContextMenu
        menu={{ items }}
        disabled
        mouseEnterDelay={0}
        mouseLeaveDelay={0}
        onOpenChange={onOpenChange}
      >
        <span>trigger</span>
      </ContextMenu>,
    )

    fireEvent.contextMenu(getByText('trigger'))

    expect(onOpenChange).not.toHaveBeenCalled()
    expect(isDropdownOpen()).toBe(false)
  })

  it('fires menu onClick and closes after item click', async () => {
    const onClick = vi.fn()
    const onOpenChange = vi.fn()
    render(
      <ContextMenu
        open
        menu={{ items, onClick }}
        mouseEnterDelay={0}
        mouseLeaveDelay={0}
        onOpenChange={onOpenChange}
      >
        <span>trigger</span>
      </ContextMenu>,
    )

    await waitFor(() => {
      expect(document.querySelector('.sue-dropdown-menu-item')).toBeTruthy()
    })

    fireEvent.click(document.querySelector('.sue-dropdown-menu-item') as HTMLElement)

    await waitFor(() => {
      expect(onClick).toHaveBeenCalled()
      expect(onOpenChange).toHaveBeenCalledWith(false, { source: 'menu' })
    })
  })
})
