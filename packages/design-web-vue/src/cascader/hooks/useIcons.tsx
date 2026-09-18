import { SueIcon } from '../../_util/icon'
import { ChevronLeft, ChevronRight, Loader2 } from '@lucide/vue'
const defaultLoadingIcon = <SueIcon icon={Loader2} spin />
const defaultExpandIcon = <SueIcon icon={ChevronRight} />
const defaultRtlExpandIcon = <SueIcon icon={ChevronLeft} />

export interface UseIconsOptions {
  isRtl: boolean
  expandIcon: any | undefined
  loadingIcon: any | undefined
  contextExpandIcon: any | undefined
  contextLoadingIcon: any | undefined
}

export default function useIcons({
  contextExpandIcon,
  contextLoadingIcon,
  expandIcon,
  loadingIcon,
  isRtl,
}: UseIconsOptions) {
  return {
    expandIcon: expandIcon ?? contextExpandIcon ?? (isRtl ? defaultRtlExpandIcon : defaultExpandIcon),
    loadingIcon: loadingIcon ?? contextLoadingIcon ?? defaultLoadingIcon,
  }
}
