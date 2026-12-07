import { useParentOverlayLayer } from '../../../_util/overlayLayer'
import type { Ref } from 'vue'
import { useLockFocus } from '../../../_util/core/Dom/focus'
import { useFocusBoundaryProvider } from '../../../_util/core/Dom/focusBoundary'
import { computed, nextTick, watch } from 'vue'

export default function useFocusable(
  getContainer: () => HTMLElement,
  open: Ref<boolean | undefined>,
  autoFocus?: Ref<boolean | undefined>,
  focusTrap?: Ref<boolean | undefined>,
  mask?: Ref<boolean | undefined>,
) {
  const managedLayer = useParentOverlayLayer()
  watch([open, () => managedLayer.value], () => { if (managedLayer.value) managedLayer.value.session.element = getContainer() }, { flush: 'post', immediate: true })
  const mergedFocusTrap = computed(() => focusTrap?.value ?? mask?.value !== false)

  // Focus lock
  const [, registerAllowedElement] = useLockFocus(computed(() => !managedLayer.value && open.value! && mergedFocusTrap.value), getContainer)
  useFocusBoundaryProvider({
    registerAllowedElement,
  })

  // Auto Focus
  watch(
    open,
    (val) => {
      if (val && autoFocus?.value === true) {
        nextTick(() => {
          getContainer()?.focus({ preventScroll: true })
        })
      }
    },
    { flush: 'post', immediate: true },
  )
}
