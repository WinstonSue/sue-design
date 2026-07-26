import type { CSSProperties, PropType, ShallowRef } from 'vue'
import { computed, defineComponent, h, ref, shallowRef, useAttrs } from 'vue'

type ScrollbarVisibility = 'auto' | 'always' | 'hidden'
type SemanticPart = 'root' | 'container' | 'track' | 'trackX' | 'trackY' | 'thumb' | 'thumbX' | 'thumbY'
type SemanticClassMap = Partial<Record<SemanticPart, string>>
type SemanticStyleMap = Partial<Record<SemanticPart, CSSProperties>>
type SemanticGetter<T> = T | ((info: { props: ScrollbarProps }) => T)

export interface ScrollbarProps {
  visibility?: ScrollbarVisibility
  visibilityX?: ScrollbarVisibility
  visibilityY?: ScrollbarVisibility
  hideDelay?: number
  native?: boolean
  classes?: SemanticGetter<SemanticClassMap>
  styles?: SemanticGetter<SemanticStyleMap>
}

export interface ScrollbarRef {
  scrollTo: {
    (options: ScrollToOptions): void
    (left: number, top?: number): void
  }
  containerRef: ShallowRef<HTMLElement | undefined>
}

function resolveSemantic<T extends Record<string, unknown>>(
  value: SemanticGetter<T> | undefined,
  props: ScrollbarProps,
): T {
  if (!value)
    return {} as T
  return typeof value === 'function' ? value({ props }) : value
}

function mergeStyle(...styles: Array<CSSProperties | CSSProperties[] | undefined>) {
  return styles.filter(Boolean)
}

export default defineComponent({
  name: 'SueScrollbar',
  inheritAttrs: false,
  props: {
    visibility: String as PropType<ScrollbarVisibility>,
    visibilityX: String as PropType<ScrollbarVisibility>,
    visibilityY: String as PropType<ScrollbarVisibility>,
    hideDelay: Number,
    native: Boolean,
    classes: [Object, Function] as PropType<ScrollbarProps['classes']>,
    styles: [Object, Function] as PropType<ScrollbarProps['styles']>,
  },
  emits: ['scroll'],
  setup(props, { emit, expose, slots }) {
    const attrs = useAttrs()
    const containerRef = shallowRef<HTMLElement>()
    const active = ref(false)
    let hideTimer: ReturnType<typeof window.setTimeout> | undefined

    const semanticClasses = computed(() => resolveSemantic(props.classes, props))
    const semanticStyles = computed(() => resolveSemantic(props.styles, props))
    const visibilityX = computed(() => props.visibilityX ?? props.visibility ?? 'auto')
    const visibilityY = computed(() => props.visibilityY ?? props.visibility ?? 'auto')

    function scrollTo(options: ScrollToOptions): void
    function scrollTo(left: number, top?: number): void
    function scrollTo(optionsOrLeft: ScrollToOptions | number, top?: number) {
      const element = containerRef.value
      if (!element)
        return
      if (typeof optionsOrLeft === 'number') {
        element.scrollTo({ left: optionsOrLeft, top })
        return
      }
      element.scrollTo(optionsOrLeft)
    }

    function showTracks() {
      active.value = true
      if (hideTimer)
        window.clearTimeout(hideTimer)
    }

    function scheduleHide() {
      if ((props.visibility ?? 'auto') !== 'auto')
        return
      if (hideTimer)
        window.clearTimeout(hideTimer)
      hideTimer = window.setTimeout(() => {
        active.value = false
      }, props.hideDelay ?? 1200)
    }

    expose({
      scrollTo,
      containerRef,
    } satisfies ScrollbarRef)

    return () => {
      const { class: attrClass, style: attrStyle, ...restAttrs } = attrs
      const showX = visibilityX.value === 'always' || (visibilityX.value === 'auto' && active.value)
      const showY = visibilityY.value === 'always' || (visibilityY.value === 'auto' && active.value)

      return h('div', {
        ...restAttrs,
        class: ['antdv-pro-scrollbar', semanticClasses.value.root, attrClass],
        style: mergeStyle({
          position: 'relative',
          overflow: 'hidden',
        }, semanticStyles.value.root, attrStyle as CSSProperties),
        onMouseenter: showTracks,
        onMouseleave: scheduleHide,
      }, [
        h('div', {
          ref: containerRef,
          class: ['antdv-pro-scrollbar-container', semanticClasses.value.container],
          style: mergeStyle({
            width: '100%',
            height: '100%',
            overflowX: visibilityX.value === 'hidden' ? 'hidden' : 'auto',
            overflowY: visibilityY.value === 'hidden' ? 'hidden' : 'auto',
            scrollbarWidth: props.native ? 'auto' : 'thin',
            scrollbarGutter: 'stable',
          }, semanticStyles.value.container),
          onScroll: (event: Event) => {
            showTracks()
            emit('scroll', event)
          },
        }, slots.default?.()),
        !props.native && showX
          ? h('div', {
              class: ['antdv-pro-scrollbar-track', 'antdv-pro-scrollbar-track-x', semanticClasses.value.track, semanticClasses.value.trackX],
              style: mergeStyle({
                position: 'absolute',
                insetInline: '10px',
                bottom: '4px',
                height: '6px',
                borderRadius: '999px',
                background: 'color-mix(in srgb, var(--sue-color-fill-secondary), transparent 20%)',
                pointerEvents: 'none',
              }, semanticStyles.value.track, semanticStyles.value.trackX),
            }, [
              h('div', {
                class: ['antdv-pro-scrollbar-thumb', 'antdv-pro-scrollbar-thumb-x', semanticClasses.value.thumb, semanticClasses.value.thumbX],
                style: mergeStyle({
                  width: '34%',
                  height: '100%',
                  borderRadius: 'inherit',
                  background: 'var(--sue-color-fill)',
                }, semanticStyles.value.thumb, semanticStyles.value.thumbX),
              }),
            ])
          : null,
        !props.native && showY
          ? h('div', {
              class: ['antdv-pro-scrollbar-track', 'antdv-pro-scrollbar-track-y', semanticClasses.value.track, semanticClasses.value.trackY],
              style: mergeStyle({
                position: 'absolute',
                insetBlock: '10px',
                insetInlineEnd: '4px',
                width: '6px',
                borderRadius: '999px',
                background: 'color-mix(in srgb, var(--sue-color-fill-secondary), transparent 20%)',
                pointerEvents: 'none',
              }, semanticStyles.value.track, semanticStyles.value.trackY),
            }, [
              h('div', {
                class: ['antdv-pro-scrollbar-thumb', 'antdv-pro-scrollbar-thumb-y', semanticClasses.value.thumb, semanticClasses.value.thumbY],
                style: mergeStyle({
                  width: '100%',
                  height: '34%',
                  borderRadius: 'inherit',
                  background: 'var(--sue-color-fill)',
                }, semanticStyles.value.thumb, semanticStyles.value.thumbY),
              }),
            ])
          : null,
      ])
    }
  },
})
