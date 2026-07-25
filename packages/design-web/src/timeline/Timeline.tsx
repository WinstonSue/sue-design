import type { LiteralUnion } from '../_util/core/type'
import type { App, CSSProperties, SlotsType } from 'vue'
import type { SemanticClassNamesType, SemanticStylesType } from '../_util/hooks'
import type { EmptyEmit, VueNode } from '../_util/type.ts'
import type { ComponentBaseProps } from '../config-provider/context.ts'
import { classNames as clsx } from '../_util/core'
import { omit } from 'es-toolkit'
import { computed, defineComponent } from 'vue'
import { useMergeSemantic, useToArr, useToProps } from '../_util/hooks'
import isNonNullable from '../_util/isNonNullable.ts'
import { toPropsRefs } from '../_util/tools'
import { resolveSlotsNode } from '../_util/vnode'
import { useBaseConfig, useComponentBaseConfig } from '../config-provider/context.ts'
import useCSSVarCls from '../config-provider/hooks/useCSSVarCls'
import { genCssVar } from '../theme/util/genStyleUtils.ts'
import useStyle from './style'
import { TIMELINE_ITEM_MARK, TimelineItem } from './TimelineItem'
import useItems from './useItems'

type Color = 'blue' | 'red' | 'green' | 'gray'

export type ItemPlacement = 'start' | 'end'

export type ItemPosition = 'left' | 'right' | 'start' | 'end'

export type TimelineStatus = 'process' | 'finish'

export type TimelineVariant = 'filled' | 'outlined'

export type TimelineSemanticName = keyof TimelineSemanticClassNames & keyof TimelineSemanticStyles

export type TimelineItemSemanticName
  = | 'root'
    | 'wrapper'
    | 'header'
    | 'title'
    | 'subtitle'
    | 'section'
    | 'content'
    | 'icon'
    | 'rail'

export interface TimelineSemanticClassNames {
  root?: string
  item?: string
  itemWrapper?: string
  itemIcon?: string
  itemSection?: string
  itemHeader?: string
  itemTitle?: string
  itemSubtitle?: string
  itemContent?: string
  itemRail?: string
}

export interface TimelineSemanticStyles {
  root?: CSSProperties
  item?: CSSProperties
  itemWrapper?: CSSProperties
  itemIcon?: CSSProperties
  itemSection?: CSSProperties
  itemHeader?: CSSProperties
  itemTitle?: CSSProperties
  itemSubtitle?: CSSProperties
  itemContent?: CSSProperties
  itemRail?: CSSProperties
}

export interface TimelineItemType {
  // Style
  color?: LiteralUnion<Color>
  className?: string
  class?: string
  style?: CSSProperties
  classes?: Partial<Record<TimelineItemSemanticName, string>>
  styles?: Partial<Record<TimelineItemSemanticName, CSSProperties>>

  // Design
  placement?: ItemPlacement
  loading?: boolean
  status?: TimelineStatus

  // Data
  key?: string | number
  title?: VueNode
  subTitle?: VueNode
  content?: VueNode
  children?: VueNode

  // Icon
  icon?: VueNode
}

export type TimelineClassNamesType = SemanticClassNamesType<
  TimelineProps,
  TimelineSemanticClassNames
>

export type TimelineMode = ItemPosition | 'alternate'

export interface TimelineProps extends ComponentBaseProps {
  pending?: VueNode
  pendingDot?: VueNode
  reverse?: boolean
  mode?: 'left' | 'alternate' | 'right' | 'start' | 'end'
  items?: TimelineItemType[]
  dotRender?: (params: { item: TimelineItemType, index: number }) => void
  labelRender?: (params: { item: TimelineItemType, index: number }) => void
  contentRender?: (params: { item: TimelineItemType, index: number }) => void
  orientation?: 'horizontal' | 'vertical'
  variant?: TimelineVariant
  classes?: TimelineClassNamesType
  styles?: TimelineStylesType
  titleSpan?: string | number
}

export type TimelineStylesType = SemanticStylesType<TimelineProps, TimelineSemanticStyles>

export interface TimelineSlots {
  pending?: () => void
  pendingDot?: () => void
  dotRender?: (params: { item: TimelineItemType, index: number }) => void
  labelRender?: (params: { item: TimelineItemType, index: number }) => void
  contentRender?: (params: { item: TimelineItemType, index: number }) => void
}

const defaults = {
  variant: 'outlined',
  orientation: 'vertical',
} as any

function hasContent<T>(value: T) {
  return value !== undefined && value !== null
}

const Timeline = defineComponent<
  TimelineProps,
  EmptyEmit,
  string,
  SlotsType<TimelineSlots>
>(
  (props = defaults, { slots, attrs }) => {
    const orientation = computed(() => props.orientation || 'vertical')

    const {
      classes: contextClassNames,
      styles: contextStyles,
      style: contextStyle,
      class: contextClassName,
    } = useComponentBaseConfig('timeline', props)

    const { prefixCls, timeline, direction, getPrefixCls } = useBaseConfig('timeline', props)
    const rootPrefixCls = computed(() => getPrefixCls())

    const { classes, styles } = toPropsRefs(props, 'classes', 'styles')
    const items = computed(() => props.items || resolveSlotsNode(slots, 'default', undefined, TIMELINE_ITEM_MARK))
    const pending = computed(() => props.pending)
    const pendingDot = computed(() => props.pendingDot)

    // ===================== Mode =======================
    const mergedMode = computed(() => {
      const normalizedMode = props.mode === 'left'
        ? 'start'
        : props.mode === 'right'
          ? 'end'
          : props.mode
      const modeList: (string | undefined)[] = ['alternate', 'start', 'end']
      return (modeList.includes(normalizedMode) ? normalizedMode : 'start') as TimelineMode
    })

    // ==================== Styles ======================
    const rootCls = useCSSVarCls(prefixCls)
    const [hashId, cssVarCls] = useStyle(prefixCls)
    const [varName] = genCssVar(rootPrefixCls.value, 'timeline')

    // ===================== Data =======================
    const rawItems = useItems(rootPrefixCls, prefixCls, mergedMode, items, pending, pendingDot)

    const mergedItems = computed(() => {
      return props.reverse ? [...rawItems.value].reverse() : rawItems.value
    })

    // =========== Merged Props for Semantic ===========
    const mergedProps = computed(() => {
      return {
        ...props,
        variant: props.variant || 'outlined',
        mode: mergedMode.value,
        orientation: orientation.value,
        items: mergedItems.value,
      } as TimelineProps
    })

    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      TimelineClassNamesType,
      TimelineStylesType,
      TimelineProps
    >(
      useToArr(contextClassNames, classes),
      useToArr(contextStyles, styles),
      useToProps(mergedProps),
    )

    // ==================== Design ======================
    const layoutAlternate = computed(
      () => {
        return mergedMode.value === 'alternate'
          || (orientation.value === 'vertical' && mergedItems.value.some(item => item.title))
      },
    )

    const renderItem = (item: TimelineItemType, index: number) => {
      const itemCls = `${prefixCls.value}-item`
      const {
        key,
        title,
        subTitle,
        content,
        icon,
        status = 'finish',
        class: itemClass,
        style,
        classes: itemClassNames = {},
        styles: itemStyles = {},
        ...restItemProps
      } = item
      const hasTitle = hasContent(title)
      const hasSubTitle = hasContent(subTitle)
      const hasItemContent = hasContent(content)
      const last = index === mergedItems.value.length - 1
      const railStatus = props.reverse
        ? status
        : mergedItems.value[index + 1]?.status ?? status

      return (
        <li
          {...omit(restItemProps, ['children', 'className', 'color', 'loading', 'placement'])}
          key={key ?? index}
          class={clsx(
            itemCls,
            `${itemCls}-${status}`,
            {
              [`${itemCls}-active`]: last,
              [`${itemCls}-custom`]: icon,
              [`${itemCls}-empty-header`]: !hasTitle && !hasSubTitle,
            },
            itemClass,
            mergedClassNames.value.item,
            itemClassNames.root,
          )}
          style={{
            ...style,
            ...mergedStyles.value.item,
            ...itemStyles.root,
          }}
        >
          <div
            class={clsx(`${itemCls}-wrapper`, mergedClassNames.value.itemWrapper, itemClassNames.wrapper)}
            style={{ ...mergedStyles.value.itemWrapper, ...itemStyles.wrapper }}
          >
            <div
              class={clsx(`${itemCls}-icon`, mergedClassNames.value.itemIcon, itemClassNames.icon)}
              style={{ ...mergedStyles.value.itemIcon, ...itemStyles.icon }}
            >
              {icon || <span class={`${itemCls}-icon-dot`} />}
            </div>

            <div
              class={clsx(`${itemCls}-section`, mergedClassNames.value.itemSection, itemClassNames.section)}
              style={{ ...mergedStyles.value.itemSection, ...itemStyles.section }}
            >
              <div
                class={clsx(`${itemCls}-header`, mergedClassNames.value.itemHeader, itemClassNames.header)}
                style={{ ...mergedStyles.value.itemHeader, ...itemStyles.header }}
              >
                {hasTitle && (
                  <div
                    class={clsx(`${itemCls}-title`, mergedClassNames.value.itemTitle, itemClassNames.title)}
                    style={{ ...mergedStyles.value.itemTitle, ...itemStyles.title }}
                  >
                    {title}
                  </div>
                )}
                {hasSubTitle && (
                  <div
                    title={typeof subTitle === 'string' ? subTitle : undefined}
                    class={clsx(`${itemCls}-subtitle`, mergedClassNames.value.itemSubtitle, itemClassNames.subtitle)}
                    style={{ ...mergedStyles.value.itemSubtitle, ...itemStyles.subtitle }}
                  >
                    {subTitle}
                  </div>
                )}

                {!last && (
                  <div
                    class={clsx(
                      `${itemCls}-rail`,
                      `${itemCls}-rail-${railStatus}`,
                      mergedClassNames.value.itemRail,
                      itemClassNames.rail,
                    )}
                    style={{ ...mergedStyles.value.itemRail, ...itemStyles.rail }}
                  />
                )}
              </div>
              {hasItemContent && (
                <div
                  class={clsx(`${itemCls}-content`, mergedClassNames.value.itemContent, itemClassNames.content)}
                  style={{ ...mergedStyles.value.itemContent, ...itemStyles.content }}
                >
                  {content}
                </div>
              )}
            </div>
          </div>
        </li>
      )
    }

    return () => {
      const { variant = 'outlined', titleSpan } = props

      const rootStyle: CSSProperties = {
        ...contextStyle.value,
        ...(timeline?.value?.style || {}),
        ...mergedStyles.value.root,
        ...((attrs as any).style || {}),
      }

      if (isNonNullable(titleSpan) && mergedMode.value !== 'alternate') {
        if (typeof titleSpan === 'number' && !Number.isNaN(titleSpan)) {
          (rootStyle as any)[varName('head-span')] = titleSpan
        }
        else {
          (rootStyle as any)[varName('head-span-ptg')] = titleSpan
        }
      }

      return (
        <ol
          {...omit(attrs, ['class', 'style'])}
          class={clsx(
            contextClassName.value,
            timeline.value?.class,
            (attrs as any).class,
            rootCls.value,
            hashId.value,
            cssVarCls.value,
            prefixCls.value,
            `${prefixCls.value}-${variant}`,
            mergedClassNames.value.root,
            {
              [`${prefixCls.value}-horizontal`]: orientation.value === 'horizontal',
              [`${prefixCls.value}-layout-alternate`]: layoutAlternate.value,
              [`${prefixCls.value}-rtl`]: direction.value === 'rtl',
            },
          )}
          style={rootStyle}
        >
          {mergedItems.value.map(renderItem)}
        </ol>
      )
    }
  },
  {
    name: 'YcTimeline',
    inheritAttrs: false,
  },
)

;(Timeline as any).install = (app: App) => {
  app.component(Timeline.name, Timeline)
  app.component(TimelineItem.name, TimelineItem)
}

export default Timeline
