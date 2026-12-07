import { fireEvent, render, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import ButtonGroup from '../ButtonGroupNamespace';

describe('ButtonGroup.Confirm', () => {
  it('renders cancel and confirm buttons', () => {
    const { container } = render(<ButtonGroup.Confirm />);
    const buttons = container.querySelectorAll('button');
    expect(buttons).toHaveLength(2);
    expect(buttons[0]).toHaveTextContent(/^取\s*消$/);
    expect(buttons[1]).toHaveTextContent(/^确\s*定$/);
  });

  it('applies size to both buttons', () => {
    const { container } = render(<ButtonGroup.Confirm size="small" />);
    const buttons = container.querySelectorAll('button');
    expect(buttons[0].className).toMatch(/sm/);
    expect(buttons[1].className).toMatch(/sm/);
  });

  it('calls onCancel', () => {
    const onCancel = vi.fn();
    const { container } = render(<ButtonGroup.Confirm onCancel={onCancel} />);
    fireEvent.click(container.querySelectorAll('button')[0]);
    expect(onCancel).toHaveBeenCalledTimes(1);
  });

  it('keeps confirm button loading while onConfirm promise is pending', async () => {
    let resolveConfirm!: () => void;
    const onConfirm = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveConfirm = resolve;
        }),
    );
    const { container } = render(<ButtonGroup.Confirm onConfirm={onConfirm} />);
    const confirmBtn = container.querySelectorAll('button')[1];
    fireEvent.click(confirmBtn);
    expect(onConfirm).toHaveBeenCalledTimes(1);
    await waitFor(() => {
      expect(confirmBtn.className).toMatch(/loading/);
    });
    resolveConfirm();
    await waitFor(() => {
      expect(confirmBtn.className).not.toMatch(/loading/);
    });
  });
});
