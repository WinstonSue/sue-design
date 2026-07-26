import type { Ref } from 'vue'
import type { SearchConfig, SelectProps } from '../Select'
import { computed } from 'vue'

export type SearchConfigResult = [Ref<boolean | undefined>, Ref<SearchConfig>]

export default function useSearchConfig(
  showSearch: Ref<boolean | SearchConfig | undefined>,
  mode: Ref<SelectProps['mode']>,
): SearchConfigResult {
  const mergedShowSearch = computed<boolean | undefined>(() => {
    const isObject = typeof showSearch.value === 'object'
    return (
      isObject
      || mode.value === 'combobox'
      || mode.value === 'tags'
      || (mode.value === 'multiple' && showSearch.value === undefined)
    )
      ? true
      : showSearch.value as boolean | undefined
  })

  const searchConfig = computed<SearchConfig>(() => {
    const isObject = typeof showSearch.value === 'object'
    const config: SearchConfig = isObject ? { ...(showSearch.value as SearchConfig) } : {}
    if (config.autoClearSearchValue === undefined) {
      config.autoClearSearchValue = true
    }
    return config
  })

  return [mergedShowSearch, searchConfig]
}
