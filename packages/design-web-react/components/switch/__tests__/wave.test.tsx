import React from 'react';

import Switch from '..';
import { fireEvent, render, waitFakeTimer } from '../../../tests/utils';

describe('click wave effect', () => {
  async function click(container: HTMLElement) {
    fireEvent.click(container.querySelector('.sue-switch')!);
    container.querySelector('.sue-switch')!.dispatchEvent(new Event('transitionstart'));
    await waitFakeTimer();
    container.querySelector('.sue-switch')!.dispatchEvent(new Event('animationend'));
    await waitFakeTimer();
  }

  it('should have click wave effect', async () => {
    jest.useFakeTimers();
    const { container } = render(<Switch />);
    await click(container);
    await click(container);

    expect(
      container.querySelector('.sue-switch')!.getAttribute('sue-switch-click-animating'),
    ).toBeFalsy();

    const event = new Event('animationend');
    Object.assign(event, { animationName: 'fadeEffect' });
    container.querySelector('.sue-switch')!.dispatchEvent(event);
    jest.clearAllTimers();
    jest.useRealTimers();
  });
});
