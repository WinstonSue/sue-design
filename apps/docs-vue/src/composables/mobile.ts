import { createSharedComposable } from '@vueuse/core'
import { useBreakpoint } from '@w-sue/design-web-vue'
import { computed } from 'vue'

export const useMobile = createSharedComposable(() => {
  const breakpoint = useBreakpoint()
  const isMobile = computed(() => breakpoint?.value?.md === false)

  return {
    isMobile,
  }
})
