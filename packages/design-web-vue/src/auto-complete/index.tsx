import type { SelectProps as VcSelectProps } from '../select/core'
import type { App, CSSProperties, SlotsType } from 'vue'
import type { SemanticClassNamesType, SemanticStylesType } from '../_util/hooks'
import type { InputStatus } from '../_util/statusUtils'
import type { VueNode } from '../_util/type'
import type {
  InternalSelectProps,
  SelectPopupSemanticClassNames,
  SelectPopupSemanticStyles,
  SelectProps,
  SelectSlots,
} from '../select'
import { Option } from '../select/core'
import { clsx } from '../_util/core'
import { filterEmpty } from '../_util/core/props-util'
import { omit } from 'es-toolkit'
import { toArray } from 'es-toolkit/compat'
import { computed, defineComponent, isVNode, Text } from 'vue'
import { getAttrStyleAndClass, useMergeSemantic, useToArr, useToProps } from '../_util/hooks'
import genPurePanel from '../_util/PurePanel.tsx'
import { toPropsRefs } from '../_util/tools'
import { devUseWarning, isDev } from '../_util/warning'
import { useComponentBaseConfig } from '../config-provider/context'
import Select from '../select'

export interface AutoCompleteSemanticClassNames {
  root?: string
  prefix?: string
  input?: string
  placeholder?: string
  content?: string
  clear?: string
}

export interface AutoCompleteSemanticStyles {
  root?: CSSProperties
  prefix?: CSSProperties
  input?: CSSProperties
  placeholder?: CSSProperties
  content?: CSSProperties
  clear?: CSSProperties
}

export interface DataSourceItemObject {
  value: string
  text: string
}

export type DataSourceItemType = DataSourceItemObject | VueNode

export type AutoCompleteClassNamesType = SemanticClassNamesType<
  AutoCompleteProps,
  AutoCompleteSemanticClassNames,
  { popup?: SelectPopupSemanticClassNames }
>

export type AutoCompleteStylesType = SemanticStylesType<
  AutoCompleteProps,
  AutoCompleteSemanticStyles,
  { popup?: SelectPopupSemanticStyles }
>

type RcEventKeys
  = | 'onClear'
    | 'onKeyUp'
    | 'onKeyDown'
    | 'onBlur'
    | 'onClick'
    | 'onActive'
    | 'onChange'
    | 'onDeselect'
    | 'onInputKeyDown'
    | 'onMouseDown'
    | 'onMouseLeave'
    | 'onMouseEnter'
    | 'onFocus'
    | 'onPopupScroll'
    | 'onPopupVisibleChange'
    | 'onSelect'
    | 'onSearch'

export interface AutoCompleteProps extends
  Omit<
    InternalSelectProps,
    | 'loading'
    | 'mode'
    | 'optionLabelProp'
    | 'labelInValue'
    | 'classes'
    | 'styles'
    | 'getInputElement'
    | 'getRawInputElement'
    | RcEventKeys
  >,
  /* @vue-ignore */
  AutoCompleteEmitsProps {
  status?: InputStatus
  popupMatchSelectWidth?: boolean | number
  styles?: AutoCompleteStylesType
  classes?: AutoCompleteClassNamesType
  popupRender?: (menu: VueNode) => any
}

export interface AutoCompleteEmits {
  'openChange': (open: boolean) => void
  'clear': NonNullable<VcSelectProps['onClear']>
  'keydown': NonNullable<VcSelectProps['onKeyDown']>
  'keyup': NonNullable<VcSelectProps['onKeyUp']>
  'blur': NonNullable<VcSelectProps['onBlur']>
  'update:value': (value: any) => void
  'click': NonNullable<VcSelectProps['onClick']>
  'active': NonNullable<VcSelectProps['onActive']>
  'change': NonNullable<VcSelectProps['onChange']>
  'deselect': NonNullable<VcSelectProps['onDeselect']>
  'inputKeydown': NonNullable<VcSelectProps['onInputKeyDown']>
  'mousedown': NonNullable<VcSelectProps['onMouseDown']>
  'mouseleave': NonNullable<VcSelectProps['onMouseLeave']>
  'mouseenter': NonNullable<VcSelectProps['onMouseEnter']>
  'focus': NonNullable<VcSelectProps['onFocus']>
  'popupScroll': NonNullable<VcSelectProps['onPopupScroll']>
  'select': NonNullable<VcSelectProps['onSelect']>
  'search': NonNullable<VcSelectProps['onSearch']>
}
export interface AutoCompleteEmitsProps {
  onOpenChange?: AutoCompleteEmits['openChange']
  onClear?: AutoCompleteEmits['clear']
  onKeydown?: AutoCompleteEmits['keydown']
  onKeyup?: AutoCompleteEmits['keyup']
  onBlur?: AutoCompleteEmits['blur']
  'onUpdate:value'?: AutoCompleteEmits['update:value']
  onClick?: AutoCompleteEmits['click']
  onActive?: AutoCompleteEmits['active']
  onChange?: AutoCompleteEmits['change']
  onDeselect?: AutoCompleteEmits['deselect']
  onInputKeydown?: AutoCompleteEmits['inputKeydown']
  onMousedown?: AutoCompleteEmits['mousedown']
  onMouseleave?: AutoCompleteEmits['mouseleave']
  onMouseenter?: AutoCompleteEmits['mouseenter']
  onFocus?: AutoCompleteEmits['focus']
  onPopupScroll?: AutoCompleteEmits['popupScroll']
  onSelect?: AutoCompleteEmits['select']
  onSearch?: AutoCompleteEmits['search']
}

export interface AutoCompleteSlots {
  default?: () => any
  suffixIcon?: SelectSlots['suffixIcon']
  prefix?: SelectSlots['prefix']
  tagRender?: SelectSlots['tagRender']
  labelRender?: SelectSlots['labelRender']
  popupRender?: SelectSlots['popupRender']
  optionRender?: SelectSlots['optionRender']
  maxTagPlaceholder?: SelectSlots['maxTagPlaceholder']
  notFoundContent?: SelectSlots['notFoundContent']
}

function isSelectOptionOrSelectOptGroup(child: any): boolean {
  return child?.type && (child.type.isSelectOption || child.type.isSelectOptGroup)
}

const omitKeys: (keyof AutoCompleteProps)[] = [
  'classes',
  'styles',
  'popupRender',
  'onClear',
  'onKeydown',
  'onKeyup',
  'onBlur',
  'onClick',
  'onActive',
  'onChange',
  'onDeselect',
  'onInputKeydown',
  'onMousedown',
  'onMouseleave',
  'onMouseenter',
  'onFocus',
  'onPopupScroll',
  'onSelect',
  'onSearch',
  'onOpenChange',
  'onUpdate:value',
]

const InternalAutoComplete = defineComponent<
  AutoCompleteProps,
  AutoCompleteEmits,
  string,
  SlotsType<AutoCompleteSlots>
>(
  (props, { slots, emit, attrs }) => {
    const { prefixCls } = useComponentBaseConfig('select', props)
    const { classes, styles } = toPropsRefs(props, 'classes', 'styles')

    const mergedProps = computed(() => {
      return {
        ...props,
      } as AutoCompleteProps
    })

    const [mergedClassNames, mergedStyles] = useMergeSemantic<
      AutoCompleteClassNamesType,
      AutoCompleteStylesType,
      AutoCompleteProps
    >(
      useToArr(classes),
      useToArr(styles),
      useToProps(mergedProps),
      computed(() => ({
        popup: {
          _default: 'root',
        },
      })),
    )

    return () => {
      const { className, style, restAttrs } = getAttrStyleAndClass(attrs)
      const childNodes = toArray(filterEmpty(slots.default?.() ?? []))
      const hasSelectOptions = !!childNodes.length && isSelectOptionOrSelectOptGroup(childNodes[0])

      let customizeInput: any
      if (
        childNodes.length === 1
        && isVNode(childNodes[0])
        && childNodes[0].type !== Text
        && !isSelectOptionOrSelectOptGroup(childNodes[0])
      ) {
        [customizeInput] = childNodes
      }

      const getInputElement = customizeInput ? () => customizeInput : undefined
      const customizeInputPlaceholder = customizeInput?.props?.placeholder
      const forwardedSlots = Object.fromEntries(
        Object.entries(slots).filter(([key]) => key !== 'default'),
      ) as Omit<AutoCompleteSlots, 'default'>

      let optionChildren: any = []
      if (hasSelectOptions) {
        optionChildren = childNodes
      }
      optionChildren = filterEmpty(optionChildren)

      if (isDev) {
        const warning = devUseWarning('AutoComplete')
        warning(
          !(customizeInput && props.size !== undefined),
          'usage',
          'You need to control style self instead of setting `size` when using customize input.',
        )
      }

      const finalClassNames = {
        root: clsx(
          `${prefixCls.value}-auto-complete`,
          mergedClassNames.value.root,
          {
            [`${prefixCls.value}-customize`]: customizeInput,
          },
          className,
        ),
        prefix: mergedClassNames.value.prefix,
        input: mergedClassNames.value.input,
        placeholder: mergedClassNames.value.placeholder,
        content: mergedClassNames.value.content,
        clear: mergedClassNames.value.clear,
        popup: {
          root: clsx(
            mergedClassNames.value.popup?.root,
          ),
          list: mergedClassNames.value.popup?.list,
          listItem: mergedClassNames.value.popup?.listItem,
        },
      }

      const finalStyles = {
        root: mergedStyles.value.root,
        prefix: mergedStyles.value.prefix,
        input: mergedStyles.value.input,
        placeholder: mergedStyles.value.placeholder,
        content: mergedStyles.value.content,
        clear: mergedStyles.value.clear,
        popup: {
          root: {
            ...mergedStyles?.value?.popup?.root,
          },
          list: mergedStyles.value.popup?.list,
          listItem: mergedStyles.value.popup?.listItem,
        },
      }

      const selectProps: Record<string, any> = omit(props, omitKeys)
      if (selectProps.placeholder === undefined && customizeInputPlaceholder !== undefined) {
        selectProps.placeholder = customizeInputPlaceholder
      }
      const onAttrs = {
        onSelect: (value: any, option: any) => {
          emit('select', value, option)
        },
        onClear: () => {
          emit('clear')
        },
        onKeydown: (e: any) => {
          emit('keydown', e)
        },
        onKeyup: (e: any) => {
          emit('keyup', e)
        },
        onBlur: (e: any) => {
          emit('blur', e)
        },
        onFocus: (e: any) => {
          emit('focus', e)
        },
        onClick: (e: any) => {
          emit('click', e)
        },
        onActive: (value: any) => {
          emit('active', value)
        },
        onChange: (value: any, option: any) => {
          emit('change', value, option)
        },
        onDeselect: (value: any, option: any) => {
          emit('deselect', value, option)
        },
        onInputKeydown: (e: any) => {
          emit('inputKeydown', e)
        },
        onMousedown: (e: any) => {
          emit('mousedown', e)
        },
        onMouseleave: (e: any) => {
          emit('mouseleave', e)
        },
        onMouseenter: (e: any) => {
          emit('mouseenter', e)
        },
        onPopupScroll: (e: any) => {
          emit('popupScroll', e)
        },
        onSearch: (value: any) => {
          emit('search', value)
        },
        onOpenChange: (open: boolean) => {
          emit('openChange', open)
        },
      }

      const inputProps = getInputElement ? ({ getInputElement } as any) : {}
      return (
        <Select
          {...omit(restAttrs, omitKeys)}
          {...selectProps}
          {...onAttrs}
          {...inputProps}
          v-slots={forwardedSlots}
          prefixCls={prefixCls.value}
          classes={finalClassNames as any}
          styles={finalStyles as any}
          style={style}
          popupRender={props.popupRender}
          popupMatchSelectWidth={props.popupMatchSelectWidth}
          mode={(Select as any).SECRET_COMBOBOX_MODE_DO_NOT_USE as SelectProps['mode']}
          suffix={null}
          {...{
            'onUpdate:value': (value: any) => emit('update:value', value),
          }}
        >
          {optionChildren}
        </Select>
      )
    }
  },
  {
    name: 'SueAutoComplete',
    inheritAttrs: false,
  },
)

const AutoComplete = InternalAutoComplete as typeof InternalAutoComplete & {
  Option: typeof Option
  install: (app: App) => void
  _InternalPanelDoNotUseOrYouWillBeFired: any
}

// We don't care debug panel
/* istanbul ignore next */
const PurePanel = genPurePanel(InternalAutoComplete, 'popupAlign', (props: any) => {
  return omit(props, ['visible'])
})

AutoComplete.Option = Option

AutoComplete._InternalPanelDoNotUseOrYouWillBeFired = PurePanel

AutoComplete.install = (app: App): void => {
  app.component(AutoComplete.name, AutoComplete)
  app.component('SueAutoCompleteOption', Option as any)
}

export { Option }
export default AutoComplete
