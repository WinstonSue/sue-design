import type { Ref } from 'vue'
import type { SearchConfig } from '../TreeSelect'
import { computed } from 'vue'

export type SearchConfigResult = [Ref<boolean | undefined>, Ref<SearchConfig>]

export default function useSearchConfig(
  showSearch: Ref<boolean | SearchConfig | undefined>,
): SearchConfigResult {
  const mergedShowSearch = computed<boolean | undefined>(() => {
    const isObject = typeof showSearch.value === 'object'
    return isObject ? true : showSearch.value as boolean | undefined
  })

  const searchConfig = computed<SearchConfig>(() => {
    const isObject = typeof showSearch.value === 'object'
    return isObject ? { ...(showSearch.value as SearchConfig) } : {}
  })

  return [mergedShowSearch, searchConfig]
}
