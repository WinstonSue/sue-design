import type { Ref } from 'vue'
import type { MaskType } from '../../_util/hooks'
import type { PreviewConfig } from '../index.tsx'
import type { GroupPreviewConfig } from '../PreviewGroup.tsx'
import { computed } from 'vue'

function normalizeMask(mask?: MaskType) {
  if (mask === true) {
    return { blur: true }
  }
  if (mask === false) {
    return false
  }
  if (mask && typeof mask === 'object') {
    return { blur: true, ...mask }
  }
  return undefined
}

export default function usePreviewConfig<T extends PreviewConfig | GroupPreviewConfig>(preview: Ref<T | boolean | undefined>) {
  // Get origin preview config
  const rawPreviewConfig = computed(() => {
    if (typeof preview.value === 'boolean') {
      return preview.value ? {} : null
    }
    return preview.value && typeof preview.value === 'object' ? preview.value : {}
  })

  const splittedPreviewConfig = computed(() => {
    if (!rawPreviewConfig.value) {
      return [rawPreviewConfig.value, '', '']
    }

    const {
      mask,
      ...restPreviewConfig
    } = rawPreviewConfig.value as GroupPreviewConfig

    const maskConfig = normalizeMask(mask)

    return [
      {
        ...restPreviewConfig,
        mask: maskConfig,
      },
    ] as const
  })

  return splittedPreviewConfig
}
