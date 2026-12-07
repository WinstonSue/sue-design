import { getSplitterCollapseLabel, getSplitterPanelRange, getSplitterResizeLabel } from '../../../design-web-shared/src/splitterAccessibility'
import useLocale from '../locale/useLocale'
import { useOverlayLayer } from '../_util/overlayLayer'
import type { SizeInfo } from './resize-observer'
import type { CSSProperties, SlotsType } from 'vue'
import type {
  SplitterClassNamesType,
  SplitterEmits,
  SplitterProps,
  SplitterSemanticDraggerClassNames,
  SplitterSlots,
  SplitterStylesType,
} from './interface'
import ResizeObserver from './resize-observer'
import { clsx } from '../_util/core'
import { omit } from 'es-toolkit'
import { watch, computed, defineComponent, Fragment, shallowRef, useId } from 'vue'
import { getAttrStyleAndClass, useMergeSemantic, useOrientation, useToArr, useToProps } from '../_util/hooks'
import { toPropsRefs } from '../_util/tools.ts'
import { devUseWarning, isDev } from '../_util/warning.ts'
import { useComponentBaseConfig } from '../config-provider/context'
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls'
import { convertChildrenToItems } from './hooks/useItems.ts'
import useResizable from './hooks/useResizable.ts'
import useResize from './hooks/useResize.ts'
import useSizes from './hooks/useSizes.ts'
import { InternalPanel } from './Panel.tsx'
import SplitBar from './SplitBar.tsx'

import useStyle from './style'

export interface InternalSplitterProps extends SplitterProps,
  /* @vue-ignore */
  SplitterEmitsProps {}

export interface SplitterEmitsProps {}

const Splitter = defineComponent<
  InternalSplitterProps,
  SplitterEmits,
  string,
  SlotsType<SplitterSlots>
>(
  (props, { slots, attrs }) => {
    const {
      prefixCls,
      rootPrefixCls,
      direction,
      class: contextClassName,
      style: contextStyle,
      classes: contextClassNames,
      styles: contextStyles,
    } = useComponentBaseConfig('splitter', props)
    const { classes, styles, orientation, vertical } = toPropsRefs(props, 'classes', 'styles', 'orientation', 'vertical')
    const rootCls = useCSSVarCls(prefixCls)
    const [hashId, cssVarCls] = useStyle(prefixCls, rootCls)

    // ======================== Direct ========================
    const [mergedOrientation, isVertical] = useOrientation(orientation, vertical)
    const splitterId = useId()
    const [locale] = useLocale('Splitter')
    const isRTL = computed(() => direction.value === 'rtl')
    const reverse = computed(() => !isVertical.value && isRTL.value)

    // ====================== Items Data ======================
    const items = shallowRef<ReturnType<typeof convertChildrenToItems>>([])

    // >>> Warning for uncontrolled

    if (isDev) {
      const warning = devUseWarning('Splitter')
      const existSize = items.value.some(item => item.size !== undefined)
      const existUndefinedSize = items.value.some(item => item.size === undefined)
      if (existSize && existUndefinedSize) {
        warning(
          false,
          'usage',
          'When part of `Splitter.Panel` has `size`, `onResize` is required or change `size` to `defaultSize`.',
        )
      }
    }

    // ====================== Container =======================
    const containerSize = shallowRef<number>()
    const onContainerResize = (size: SizeInfo) => {
      const { offsetWidth, offsetHeight } = size
      const _containerSize = isVertical.value ? offsetHeight : offsetWidth
      // Skip when container has no size, Such as nested in a hidden tab panel
      if (_containerSize === 0) {
        return
      }
      containerSize.value = _containerSize
    }

    // ========================= Size =========================
    const [panelSizes, itemPxSizes, itemPtgSizes, itemPtgMinSizes, itemPtgMaxSizes, updateSizes] = useSizes(items, containerSize as any)

    // ====================== Resizable =======================
    const resizableInfos = useResizable(items, itemPxSizes, reverse)
    const [onOffsetStart, onOffsetUpdate, onOffsetEnd, onCollapse, movingIndex, resizeByKeyboard] = useResize(
      items,
      resizableInfos,
      itemPtgSizes,
      containerSize,
      updateSizes,
      reverse,
    )

    // ======================== Events ========================

    const onInternalResizeStart = (index: number) => {
      onOffsetStart(index)
      props?.onResizeStart?.(itemPxSizes.value)
    }

    const onInternalResizeUpdate = (index: number, offset: number, lazyEnd?: boolean) => {
      const nextSizes = onOffsetUpdate(index, offset)
      if (lazyEnd) {
        props?.onResizeEnd?.(nextSizes)
      }
      else {
        props?.onResize?.(nextSizes)
      }
    }

    const onInternalResizeEnd = (lazyEnd?: boolean) => {
      onOffsetEnd()
      if (!lazyEnd) {
        props?.onResizeEnd?.(itemPxSizes.value)
      }
    }

    const onKeyboardResize = (index: number, offset: number) => {
      props.onResizeStart?.(itemPxSizes.value)
      const sizes = resizeByKeyboard(index, reverse.value ? -offset : offset)
      props.onResize?.(sizes)
      props.onResizeEnd?.(sizes)
    }

    const onInternalCollapse = (index: number, type: 'start' | 'end') => {
      const nextSizes = onCollapse(index, type)
      props?.onResize?.(nextSizes)
      props?.onResizeEnd?.(nextSizes)
      const collapsed = nextSizes.map(size => Math.abs(size) < Number.EPSILON)
      props?.onCollapse?.(collapsed, nextSizes)
      props?.['onUpdate:collapse']?.(collapsed)
    }

    // =========== Merged Props for Semantic ==========
    const mergedProps = computed(() => {
      return {
        ...props,
        vertical: isVertical.value,
        orientation: mergedOrientation.value,
      } as SplitterProps
    })

    // ======================== Styles ========================
    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      SplitterClassNamesType,
      SplitterStylesType,
      SplitterProps
    >(
      useToArr(contextClassNames, classes),
      useToArr(contextStyles, styles),
      useToProps(mergedProps),
      computed(() => ({
        // Convert `classNames.dragger: 'a'` to
        // `classNames.dragger: { default: 'a' }`
        dragger: {
          _default: 'default',
        },
      })),
    )

    const dragLayer = useOverlayLayer({ open: computed(() => typeof movingIndex.value === 'number') })
    watch(movingIndex, value => { if (typeof value !== 'number') dragLayer.release() })
    const stackSizes = computed(() => {
      const mergedSizes: number[] = []
      let stack = 0
      const len = items.value.length
      for (let i = 0; i < len; i += 1) {
        stack += itemPtgSizes.value[i]!
        mergedSizes.push(stack)
      }
      return mergedSizes
    })
    return () => {
      const {
        rootClass,
        lazy,
        draggerIcon,
        collapsible,
      } = props
      const collapseIcons = collapsible?.icon

      // Update items from slots in render function for reactivity
      items.value = convertChildrenToItems(slots?.default?.() ?? [])
      const { className, style, restAttrs } = getAttrStyleAndClass(attrs)
      const containerClassName = clsx(
        prefixCls.value,
        className,
        `${prefixCls.value}-${mergedOrientation.value}`,
        {
          [`${prefixCls.value}-rtl`]: isRTL.value,
        },
        rootClass,
        mergedClassNames.value.root,
        contextClassName.value,
        cssVarCls.value,
        rootCls.value,
        hashId.value,
      )

      // ======================== Render ========================
      const maskCls = `${prefixCls.value}-mask`

      const mergedStyle = {
        ...mergedStyles.value.root,
        ...contextStyle.value,
        ...style,
      }
      return (
        <ResizeObserver onResize={onContainerResize}>
          <div {...restAttrs} style={mergedStyle} class={containerClassName}>
            {items.value?.map?.((item, idx) => {
              const panelProps = {
                ...omit(item, ['_$slots']),
                id: item.id ?? `${splitterId}-panel-${idx}`,
                class: clsx(mergedClassNames.value.panel, item.class),
                style: { ...mergedStyles.value.panel, ...item.style },
              }
              // Panel
              const panel = (
                <InternalPanel {...panelProps} prefixCls={prefixCls.value} size={panelSizes.value[idx]}>
                  {item._$slots?.default?.()}
                </InternalPanel>
              )
              // Split Bar
              let splitBar: any | null = null

              const resizableInfo = resizableInfos.value[idx]
              if (resizableInfo) {
                const range = getSplitterPanelRange(idx, itemPtgSizes.value, itemPtgMinSizes.value, itemPtgMaxSizes.value)
                const accessible = props.draggerAccessibility?.(range)
                const previous = stackSizes.value[idx - 1]
                const next = stackSizes.value[idx + 1]
                const previousSize = Number.isFinite(previous) ? previous! : 0
                const nextSize = Number.isFinite(next) ? next! : 1
                const ariaMinStart = previousSize + itemPtgMinSizes.value[idx]!
                const ariaMinEnd = nextSize - itemPtgMaxSizes.value[idx + 1]!

                const ariaMaxStart = previousSize + itemPtgMaxSizes.value[idx]!
                const ariaMaxEnd = nextSize - itemPtgMinSizes.value[idx + 1]!

                splitBar = (
                  <SplitBar
                    lazy={lazy}
                    index={idx}
                    active={movingIndex.value === idx}
                    prefixCls={prefixCls.value}
                    rootPrefixCls={rootPrefixCls.value}
                    vertical={isVertical.value}
                    resizable={resizableInfo.resizable}
                    draggerStyle={mergedStyles.value.dragger as CSSProperties}
                    draggerClassName={mergedClassNames.value.dragger as SplitterSemanticDraggerClassNames}
                    draggerIcon={draggerIcon}
                    collapseIcons={collapseIcons}
                    v-slots={slots}
                    draggerRange={range}
                    draggerLabel={accessible?.['aria-label'] ?? getSplitterResizeLabel(idx, locale.value)}
                    draggerLabelledBy={accessible?.['aria-labelledby']}
                    draggerValueText={accessible?.['aria-valuetext']}
                    controls={panelProps.id}
                    collapseStartLabel={getSplitterCollapseLabel(idx, 'start', reverse.value, itemPxSizes.value, locale.value)}
                    collapseEndLabel={getSplitterCollapseLabel(idx, 'end', reverse.value, itemPxSizes.value, locale.value)}
                    onKeyboardResize={onKeyboardResize}
                    ariaNow={stackSizes.value![idx]! * 100}
                    ariaMin={Math.max(ariaMinStart, ariaMinEnd) * 100}
                    ariaMax={Math.min(ariaMaxStart, ariaMaxEnd) * 100}
                    startCollapsible={resizableInfo.startCollapsible}
                    endCollapsible={resizableInfo.endCollapsible}
                    showStartCollapsibleIcon={resizableInfo.showStartCollapsibleIcon}
                    showEndCollapsibleIcon={resizableInfo.showEndCollapsibleIcon}
                    onDraggerDoubleClick={props?.onDraggerDoubleClick}
                    onOffsetStart={onInternalResizeStart}
                    onOffsetUpdate={(index, offsetX, offsetY, lazyEnd) => {
                      let offset = isVertical.value ? offsetY : offsetX
                      if (reverse.value) {
                        offset = -offset
                      }

                      onInternalResizeUpdate(index, offset, lazyEnd)
                    }}
                    onOffsetEnd={onInternalResizeEnd}
                    onCollapse={onInternalCollapse}
                    containerSize={containerSize.value || 0}
                  />
                )
              }
              return (
                <Fragment key={`split-panel-${idx}`}>
                  {panel}
                  {splitBar}
                </Fragment>
              )
            })}
            {/* Fake mask for cursor */}
            {typeof movingIndex.value === 'number' && (
              <div aria-hidden style={{ zIndex: dragLayer.zIndex.value }} class={clsx(maskCls, `${maskCls}-${mergedOrientation.value}`)} />
            )}
          </div>
        </ResizeObserver>
      )
    }
  },
  {
    name: 'SueSplitter',
    inheritAttrs: false,
  },
)

export default Splitter
