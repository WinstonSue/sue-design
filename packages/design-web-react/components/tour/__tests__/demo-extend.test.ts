import type React from 'react';

import type { TourProps } from '../.';
import { extendTest } from '../../../tests/shared/demoTest';

vi.mock('../.', async () => {
  const OriReact: typeof React = await vi.importActual('react');
  const OriTour = (await vi.importActual('../.')).default;
  const ProxyTour = OriReact.forwardRef<any, TourProps>((props, ref) =>
    OriReact.createElement(OriTour, { ...props, open: true, ref }),
  );
  return { default: ProxyTour };
});

extendTest('tour', { skip: ['render-panel.tsx'] });
