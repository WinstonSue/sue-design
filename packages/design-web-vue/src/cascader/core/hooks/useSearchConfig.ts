import type { Ref } from 'vue'
import type { CascaderProps, SearchConfig } from '../Cascader'
import { warning } from '../../../_util/core'
import { computed } from 'vue'

export type SearchConfigResult = [Ref<boolean>, Ref<SearchConfig>]

export default function useSearchConfig(
  showSearch: Ref<CascaderProps['showSearch']>,
): SearchConfigResult {
  const mergedShowSearch = computed<boolean>(() => {
    if (!showSearch.value) {
      return false
    }
    return typeof showSearch.value === 'object' ? true : !!showSearch.value
  })

  const searchConfig = computed<SearchConfig>(() => {
    if (!mergedShowSearch.value) {
      return {}
    }

    let config: SearchConfig = {
      matchInputWidth: true,
      limit: 50,
    }

    if (showSearch.value && typeof showSearch.value === 'object') {
      config = {
        ...config,
        ...showSearch.value,
      }
    }

    if ((config.limit as number) <= 0) {
      config.limit = false

      if (process.env.NODE_ENV !== 'production') {
        warning(false, '\'limit\' of showSearch should be positive number or false.')
      }
    }

    return config
  })

  return [mergedShowSearch, searchConfig]
}
