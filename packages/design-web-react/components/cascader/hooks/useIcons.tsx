import { SueIcon } from '../../_util/icon'
import { ChevronLeft, ChevronRight, Loader2 } from 'lucide-react'
import * as React from 'react';

const defaultLoadingIcon = <SueIcon icon={Loader2} spin />;
const defaultExpandIcon = <SueIcon icon={ChevronRight} />;
const defaultRtlExpandIcon = <SueIcon icon={ChevronLeft} />;

export interface UseIconsOptions {
  isRtl: boolean;
  expandIcon: React.ReactNode;
  loadingIcon: React.ReactNode;
  contextExpandIcon: React.ReactNode;
  contextLoadingIcon: React.ReactNode;
}

export default function useIcons({
  contextExpandIcon,
  contextLoadingIcon,
  expandIcon,
  loadingIcon,
  isRtl,
}: UseIconsOptions) {
  return React.useMemo(
    () => ({
      expandIcon:
        expandIcon ?? contextExpandIcon ?? (isRtl ? defaultRtlExpandIcon : defaultExpandIcon),
      loadingIcon: loadingIcon ?? contextLoadingIcon ?? defaultLoadingIcon,
    }),
    [contextExpandIcon, contextLoadingIcon, expandIcon, isRtl, loadingIcon],
  );
}
