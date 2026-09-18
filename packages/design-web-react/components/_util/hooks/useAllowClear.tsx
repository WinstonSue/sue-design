import { SueIcon } from '../../_util/icon'
import { CircleX } from 'lucide-react'
import React, { useMemo } from 'react';

import type { BaseInputProps } from '@rc-component/input';

import fallbackProp from '../fallbackProp';
import { isPlainObject } from '../is';

export type AllowClear = BaseInputProps['allowClear'];

interface UseAllowClearOptions {
  allowClear: AllowClear;
  contextAllowClear?: AllowClear;
  contextClearIcon?: React.ReactNode;
  defaultAllowClear?: boolean;
}

export const useAllowClear = (options: UseAllowClearOptions): AllowClear => {
  const { allowClear, contextAllowClear, contextClearIcon, defaultAllowClear } = options;

  return useMemo(() => {
    const mergedAllowClear = allowClear ?? contextAllowClear ?? defaultAllowClear;
    if (!mergedAllowClear) {
      return false;
    }
    return {
      clearIcon: fallbackProp(
        isPlainObject(allowClear) ? allowClear?.clearIcon : undefined,
        isPlainObject(contextAllowClear) ? contextAllowClear?.clearIcon : contextClearIcon,
        <SueIcon icon={CircleX} />,
      ),
      disabled:
        (isPlainObject(allowClear) ? allowClear?.disabled : undefined) ??
        (isPlainObject(contextAllowClear) ? contextAllowClear?.disabled : undefined),
    };
  }, [allowClear, contextAllowClear, contextClearIcon, defaultAllowClear]);
};
