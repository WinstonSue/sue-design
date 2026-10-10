import * as React from 'react';

export interface TriggerMockContextProps {
  popupVisible?: boolean;
  mock?: false;
}

export const TriggerMockContext = React.createContext<TriggerMockContextProps>({});
