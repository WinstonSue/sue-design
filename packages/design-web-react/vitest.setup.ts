import '@testing-library/jest-dom/vitest';
import React from 'react';
import { vi } from 'vitest';

import { TriggerMockContext } from './tests/shared/demoTestContext';
import './tests/setup-env';

vi.mock('@rc-component/trigger', async () => {
  const actual = await vi.importActual<typeof import('@rc-component/trigger')>('@rc-component/trigger');
  const mocked = await vi.importActual<typeof import('@rc-component/trigger/es/mock')>(
    '@rc-component/trigger/es/mock',
  );
  const Origin = mocked.default;
  const Trigger = React.forwardRef((props: Record<string, unknown>, ref) => {
    const context = React.useContext(TriggerMockContext);
    const popupVisible = context && context.mock !== false && context.popupVisible !== undefined
      ? context.popupVisible
      : props.popupVisible;
    return React.createElement(Origin, { ...props, popupVisible, ref });
  });
  return { ...actual, default: Trigger };
});

vi.mock('react', async () => {
  const origin = await vi.importActual<typeof import('react')>('react');
  if (process.env.MOCK_USE_ID === 'false') {
    return origin;
  }
  return {
    ...origin,
    useId: () => 'test-id',
  };
});
