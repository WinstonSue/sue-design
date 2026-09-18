import { SueIcon } from '../_util/icon'
import { ArrowLeftRight, ChevronLeft, ChevronRight, RotateCcw, RotateCw, X, ZoomIn, ZoomOut } from '@lucide/vue'
import type { PreviewGroupProps as VcPreviewGroupProps } from './core'
import type { MaskType } from '../_util/hooks'
import type { ImageClassNamesType, ImageStylesType } from './index'
import { PreviewGroup as VcPreviewGroup } from './core'
import { clsx } from '../_util/core'
import { getAttrStyleAndClass } from '../_util/core/props-util'
import { omit } from 'es-toolkit'
import { computed, defineComponent } from 'vue'
import { useMergeSemantic, useToArr, useToProps } from '../_util/hooks'
import { toPropsRefs } from '../_util/tools'
import { useComponentBaseConfig } from '../config-provider/context'
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls'
import useMergedPreviewConfig from './hooks/useMergedPreviewConfig'
import usePreviewConfig from './hooks/usePreviewConfig'
import useStyle from './style'

export const icons = {
  rotateLeft: <SueIcon icon={RotateCcw} />,
  rotateRight: <SueIcon icon={RotateCw} />,
  zoomIn: <SueIcon icon={ZoomIn} />,
  zoomOut: <SueIcon icon={ZoomOut} />,
  close: <SueIcon icon={X} />,
  left: <SueIcon icon={ChevronLeft} />,
  right: <SueIcon icon={ChevronRight} />,
  flipX: <SueIcon icon={ArrowLeftRight} />,
  flipY: <SueIcon icon={ArrowLeftRight} rotate={90} />,
}

type OriginPreviewConfig = NonNullable<Exclude<VcPreviewGroupProps['preview'], boolean>>

export type GroupPreviewConfig = OriginPreviewConfig
  & { mask?: MaskType }

export interface PreviewGroupProps extends
  Omit<VcPreviewGroupProps, 'preview' | 'styles'> {
  preview?: boolean | GroupPreviewConfig
  classes?: ImageClassNamesType
  styles?: ImageStylesType
}

const InternalPreviewGroup = defineComponent<PreviewGroupProps>(
  (props, { attrs, slots }) => {
    // =============================== MISC ===============================
    const {
      getPrefixCls,
      getPopupContainer: getContextPopupContainer,
      direction,
      preview: contextPreview,
      classes: contextClassNames,
      styles: contextStyles,
    } = useComponentBaseConfig('image', undefined, ['preview'])
    const { preview, classes, styles } = toPropsRefs(props, 'preview', 'classes', 'styles')

    const prefixCls = computed(() => getPrefixCls('image', props.previewPrefixCls))
    const previewPrefixCls = computed(() => `${prefixCls.value}-preview`)

    // ============================== Style ===============================
    const rootCls = useCSSVarCls(prefixCls)
    const [hashId, cssVarCls] = useStyle(prefixCls, rootCls)

    const mergedRootClassName = computed(() => clsx(hashId.value, cssVarCls.value, rootCls.value))

    // ============================= Preview ==============================
    const previewConfigCtx = usePreviewConfig(preview)
    const previewConfig = computed(() => previewConfigCtx.value?.[0])
    const contextPreviewConfigCtx = usePreviewConfig(contextPreview)
    const contextPreviewConfig = computed(() => contextPreviewConfigCtx.value?.[0])

    // ============================ Semantics =============================
    const memoizedIcons = computed(() => {
      return {
        ...icons,
        left: direction.value === 'rtl' ? <SueIcon icon={ChevronRight} /> : <SueIcon icon={ChevronLeft} />,
        right: direction.value === 'rtl' ? <SueIcon icon={ChevronLeft} /> : <SueIcon icon={ChevronRight} />,
      }
    })

    const mergedPreview = useMergedPreviewConfig(
      // Preview config
      previewConfig as any,
      contextPreviewConfig as any,

      // MISC
      prefixCls,
      mergedRootClassName,
      getContextPopupContainer,
      computed(() => icons),
    )

    const mergedMask = computed(() => mergedPreview.value?.mask)
    const blurClassName = computed(() => mergedPreview.value?.blurClassName)

    // =========== Merged Props for Semantic ===========
    const mergedProps = computed(() => {
      return {
        ...props,
      } as PreviewGroupProps
    })

    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      ImageClassNamesType,
      ImageStylesType,
      PreviewGroupProps
    >(
      useToArr(
        contextClassNames,
        classes,
        computed(() => {
          return {
            popup: {
              mask: clsx(
                {
                  [`${prefixCls.value}-preview-mask-hidden`]: !mergedMask.value,
                },
                blurClassName.value,
              ),
            },
          }
        }),
      ),
      useToArr(
        contextStyles,
        styles,
      ),
      useToProps(mergedProps),
      computed(() => {
        return {
          popup: {
            _default: 'root',
          },
        }
      }),
    )
    return () => {
      const otherProps = omit(props, ['previewPrefixCls', 'preview', 'classNames', 'classes', 'styles'])
      const { className, style, restAttrs } = getAttrStyleAndClass(attrs)
      return (
        <VcPreviewGroup
          {...restAttrs}
          class={className}
          style={style}
          preview={mergedPreview.value}
          previewPrefixCls={previewPrefixCls.value}
          icons={memoizedIcons.value}
          {...otherProps}
          classNames={mergedClassNames.value}
          styles={mergedStyles.value as any}
          v-slots={slots}
        />
      )
    }
  },
  {
    name: 'SueImagePreviewGroup',
    inheritAttrs: false,
  },
)

export default InternalPreviewGroup
