import type * as React from 'react';

import type { SizeType } from '../config-provider/SizeContext';

/** Layout props shared by dropdown button and similar compound controls. */
export interface ButtonGroupProps {
  size?: SizeType;
  style?: React.CSSProperties;
  className?: string;
  prefixCls?: string;
  children?: React.ReactNode;
}
