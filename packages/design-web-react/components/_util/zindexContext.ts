import React from 'react';
import type { OverlaySession, OverlaySnapshot } from '../../../design-web-shared/src/overlayRegistry';
const ZIndexContext = React.createContext<{ session: OverlaySession; snapshot: OverlaySnapshot } | undefined>(undefined);
if (process.env.NODE_ENV !== 'production') ZIndexContext.displayName = 'OverlayContext';
export default ZIndexContext;
