import userEvent from '@testing-library/user-event';

import Button from '..';
import { act, render, waitFor } from '../../../tests/utils';

vi.mock('@rc-component/util', async () => {
  const util = await vi.importActual<any>('@rc-component/util');
  return {
    ...util,
    isVisible: () => true,
  };
});

describe('click wave effect', () => {
  async function clickButton(button: HTMLElement) {
    await userEvent.click(button);
    // Wave mounts on one frame and measures the target on the next.
    const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    await act(nextFrame);
    await act(nextFrame);
  }

  it('should have click wave effect for primary button', async () => {
    const { getByRole } = render(<Button type="primary">button</Button>);
    const button = getByRole('button');
    await clickButton(button);
    await waitFor(() => expect(button.querySelector('.sue-wave')).toBeInTheDocument());
  });

  it('should have click wave effect for default button', async () => {
    const { getByRole } = render(<Button>button</Button>);
    const button = getByRole('button');
    await clickButton(button);
    await waitFor(() => expect(button.querySelector('.sue-wave')).toBeInTheDocument());
  });

  it('should not have click wave effect for link type button', async () => {
    const { getByRole } = render(<Button type="link">button</Button>);
    const button = getByRole('button');
    await clickButton(button);
    expect(button.querySelector('.sue-wave')).not.toBeInTheDocument();
  });

  it('should not have click wave effect for text type button', async () => {
    const { getByRole } = render(<Button type="text">button</Button>);
    const button = getByRole('button');
    await clickButton(button);
    expect(button.querySelector('.sue-wave')).not.toBeInTheDocument();
  });
});
