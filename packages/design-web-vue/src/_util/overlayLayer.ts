import type { InjectionKey, PropType, Ref } from 'vue'
import { computed, defineComponent, inject, markRaw, onScopeDispose, provide, shallowRef, watch } from 'vue'
import { OverlaySession, getOverlayRegistry } from '../../../design-web-shared/src/overlayRegistry'
import type { OverlayKind } from '../../../design-web-shared/src/overlayRegistry'
import { useToken } from '../theme/internal'
export { getOverlayRegistry }
export interface OverlayLayer {
  session: OverlaySession
  zIndex: Ref<number | undefined>
  allowed: Ref<boolean>
  interactive: Ref<boolean>
  open: Ref<boolean>
  readonly generation: number
  activate: () => void
  release: (generation?: number) => void
}
const key: InjectionKey<Ref<OverlayLayer | undefined>> = Symbol('OverlayLayer')
const pureKey: InjectionKey<boolean> = Symbol('PureOverlay')
export function useParentOverlayLayer() { return inject(key, shallowRef<OverlayLayer>()) }
export function providePureOverlay() { provide(pureKey, true) }
export function useOverlayLayer(options: {
  open: Ref<boolean>; trap?: Ref<boolean>; restore?: Ref<boolean>; kind?: OverlayKind; zIndex?: Ref<unknown>; priority?: boolean; passive?: boolean;
  parent?: () => OverlayLayer | undefined; activationKey?: Ref<unknown>;
  getDocument?: () => Document | undefined; onEscape?: (event: KeyboardEvent) => void
}): OverlayLayer {
  const [, token] = useToken()
  const inherited = useParentOverlayLayer()
  const pure = inject(pureKey, false)
  const session = markRaw(new OverlaySession())
  const snapshot = shallowRef(session.getSnapshot())
  const parent = computed(() => options.parent?.() ?? inherited.value)
  const allowed = computed(() => {
    if (!parent.value) return true
    void parent.value.zIndex.value
    return !parent.value.session.disposed && parent.value.open.value && parent.value.allowed.value
  })
  const open = computed(() => options.open.value && allowed.value)
  const unsubscribe = session.subscribe(() => { snapshot.value = session.getSnapshot() })
  // Unique tooltip options are stored in a deep ref. Keep the layer's nested refs intact.
  const layer: OverlayLayer = markRaw({ session, zIndex: computed(() => snapshot.value.zIndex), allowed,
    interactive: computed(() => snapshot.value.interactive), open,
    get generation() { return session.generation }, activate: session.activate, release: session.release })
  watch([open, () => token.value.zIndexPopupBase, () => options.zIndex?.value, () => parent.value, () => options.getDocument?.(), () => options.activationKey?.value, () => options.trap?.value, () => parent.value?.zIndex.value, () => options.restore?.value], (_, previous) => {
    const doc = options.getDocument?.() ?? (typeof document === 'undefined' ? undefined : document)
    session.configure({ open: open.value && !pure, base: token.value.zIndexPopupBase, kind: options.priority ? 'feedback' : options.kind ?? 'popup',
      parent: parent.value?.session, document: doc, zIndex: options.zIndex?.value as number | undefined,
      passive: options.passive, trap: options.trap?.value, restore: options.restore?.value, onEscape: options.onEscape })
    if (previous && previous[5] !== options.activationKey?.value && session.active) session.closing = true
    session.sync()
  }, { immediate: true, flush: 'sync' })
  onScopeDispose(() => { session.dispose(); unsubscribe() })
  return layer
}
export const OverlayLayerProvider = defineComponent({
  name: 'OverlayLayerProvider', inheritAttrs: false,
  props: { value: { type: Object as PropType<OverlayLayer> } },
  setup(props, { slots }) { provide(key, computed(() => props.value)); return () => slots.default?.() },
})
