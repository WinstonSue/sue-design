import { useMemo } from 'react';

import type { PreviewConfig } from '..';
import type { MaskType } from '../../_util/hooks';
import { isPlainObject } from '../../_util/is';
import type { GroupPreviewConfig } from '../PreviewGroup';

function normalizeMask(mask?: MaskType) {
  if (typeof mask === 'boolean' || isPlainObject(mask)) {
    return mask;
  }
  return undefined;
}

export default function usePreviewConfig<T extends PreviewConfig | GroupPreviewConfig>(
  preview?: boolean | T,
): T | null {
  const rawPreviewConfig = useMemo(() => {
    if (typeof preview === 'boolean') {
      return preview ? ({} as T) : null;
    }
    return isPlainObject(preview) ? preview : null;
  }, [preview]);

  return useMemo(() => {
    if (!rawPreviewConfig) {
      return rawPreviewConfig;
    }

    const { cover, mask, ...restPreviewConfig } = rawPreviewConfig as T & {
      cover?: PreviewConfig['cover'];
      mask?: PreviewConfig['mask'];
    };

    return {
      ...restPreviewConfig,
      cover,
      mask: normalizeMask(
        typeof mask === 'boolean' || isPlainObject(mask) ? (mask as MaskType) : undefined,
      ),
    } as T;
  }, [rawPreviewConfig]);
}
