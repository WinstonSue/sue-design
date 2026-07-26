import type { PickerMode, PickerRef } from '../date-picker/core'
import type { App, CSSProperties, SlotsType } from 'vue'
import type {
  SemanticClassNamesType,
  SemanticStylesType,
} from '../_util/hooks'
import type { InputStatus } from '../_util/statusUtils'
import type { AnyObject, VueNode } from '../_util/type'
import type {
  PickerProps,
  RangePickerProps,
} from '../date-picker/generatePicker'
import { computed, defineComponent, shallowRef } from 'vue'
import genPurePanel from '../_util/PurePanel.tsx'
import { toPropsRefs } from '../_util/tools'
import DatePicker from '../date-picker'
import useMergedPickerSemantic from '../date-picker/hooks/useMergedPickerSemantic'
import { useVariants } from '../form/hooks/useVariant'

export type TimePickerSemanticName = keyof TimePickerSemanticClassNames
  & keyof TimePickerSemanticStyles

// import type { SemanticName } from '@rc-component/picker/interface';
export interface TimePickerSemanticClassNames {
  root?: string
  prefix?: string
  input?: string
  suffix?: string
}

// import type { SemanticName } from '@rc-component/picker/interface';
export interface TimePickerSemanticStyles {
  root?: CSSProperties
  prefix?: CSSProperties
  input?: CSSProperties
  suffix?: CSSProperties
}

export type TimePickerPanelSemanticName = keyof TimePickerPanelSemanticClassNames
  & keyof TimePickerPanelSemanticStyles

export interface TimePickerPanelSemanticClassNames {
  root?: string
  content?: string
  item?: string
  footer?: string
  container?: string
}

export interface TimePickerPanelSemanticStyles {
  root?: CSSProperties
  content?: CSSProperties
  item?: CSSProperties
  footer?: CSSProperties
  container?: CSSProperties
}

export type TimePickerClassNames = SemanticClassNamesType<
  TimePickerProps,
  TimePickerSemanticClassNames,
  { popup?: string | TimePickerPanelSemanticClassNames }
>

export type TimePickerStyles = SemanticStylesType<
  TimePickerProps,
  TimePickerSemanticStyles,
  { popup?: TimePickerPanelSemanticStyles }
>

export interface PickerTimeProps<DateType extends AnyObject> extends Omit<PickerProps<DateType>, 'picker' | 'showTime'> {

}

export interface RangePickerTimeProps<DateType extends AnyObject> extends Omit<
  RangePickerProps<DateType>,
  'showTime' | 'picker'
> {}

const { TimePicker: InternalTimePicker, RangePicker: InternalRangePicker } = DatePicker

export interface TimePickerLocale {
  placeholder?: string
  rangePlaceholder?: [string, string]
}

type BaseTimeRangePickerProps = Omit<RangePickerTimeProps<AnyObject>, 'picker' | 'onKeydown'>

export interface TimeRangePickerProps extends BaseTimeRangePickerProps,
  /* @vue-ignore */
  Omit<TimeRangePickerEmitsProps, keyof BaseTimeRangePickerProps> {}

export interface TimeRangePickerEmits<DateType = AnyObject> {
  'change': (dates: DateType[] | null, dateStrings: [string, string]) => void
  'update:value': (dates: DateType[] | null) => void
  'calendarChange': (dates: DateType[], dateStrings: [string, string], info: any) => void
  'panelChange': (dates: DateType[], modes: [PickerMode, PickerMode]) => void
  'openChange': (open: boolean) => void
  'ok': (dates: DateType[]) => void
  'focus': (e: FocusEvent, info: any) => void
  'blur': (e: FocusEvent, info: any) => void
  'keydown': (e: KeyboardEvent, preventDefault: VoidFunction) => void
}

const RangePicker = defineComponent<
  TimeRangePickerProps,
  TimeRangePickerEmits
>(
  (props, { slots, emit, expose, attrs }) => {
    const rangeRef = shallowRef<PickerRef>()

    const onChange = (dates: AnyObject[] | null, dateStrings: [string, string]) => {
      emit('update:value', dates)
      emit('change', dates, dateStrings)
    }

    const onCalendarChange = (dates: AnyObject[], dateStrings: [string, string], info: any) => {
      emit('calendarChange', dates, dateStrings, info)
    }

    const onPanelChange = (dates: AnyObject[], modes: [PickerMode, PickerMode]) => {
      emit('panelChange', dates, modes)
    }

    const onOpenChange = (open: boolean) => {
      emit('openChange', open)
    }

    const onOk = (dates: AnyObject[]) => {
      emit('ok', dates)
    }

    const onFocus = (e: FocusEvent, info: any) => {
      emit('focus', e, info)
    }

    const onBlur = (e: FocusEvent, info: any) => {
      emit('blur', e, info)
    }

    const onKeyDown = (e: KeyboardEvent, preventDefault: VoidFunction) => {
      emit('keydown', e, preventDefault)
    }

    expose({
      focus: (options?: FocusOptions) => rangeRef.value?.focus?.(options as any),
      blur: () => rangeRef.value?.blur?.(),
      nativeElement: computed(() => rangeRef.value?.nativeElement),
    })

    return () => {
      return (
        <InternalRangePicker
          {...attrs}
          {...props as any}
          ref={rangeRef as any}
          picker="time"
          mode={undefined}
          onChange={onChange}
          onCalendarChange={onCalendarChange}
          onPanelChange={onPanelChange}
          onOpenChange={onOpenChange}
          onOk={onOk}
          onFocus={onFocus}
          onBlur={onBlur}
          onKeydown={onKeyDown}
          v-slots={slots}
        />
      )
    }
  },
  {
    name: 'SueTimeRangePicker',
    inheritAttrs: false,
  },
)

type BaseTimePickerProps = Omit<PickerTimeProps<AnyObject>, 'picker' | 'classes' | 'styles' | 'onKeydown'>

export interface TimePickerProps
  extends BaseTimePickerProps,
  /* @vue-ignore */
  Omit<TimePickerEmitsProps, keyof BaseTimePickerProps> {
  status?: InputStatus
  rootClass?: string

  classes?: TimePickerClassNames
  styles?: TimePickerStyles
}

export interface TimePickerSlots {
  renderExtraFooter?: (mode: PickerMode) => any
  suffixIcon?: () => any
  [key: string]: any
}

export interface TimePickerEmits<DateType = AnyObject> {
  'change': (date: DateType | DateType[] | null, dateString: string | string[]) => void
  'update:value': (date: DateType | DateType[] | null) => void
  'calendarChange': (date: DateType | DateType[], dateString: string | string[], info: any) => void
  'panelChange': (date: DateType, mode: PickerMode) => void
  'openChange': (open: boolean) => void
  'ok': (date: DateType | DateType[]) => void
  'select': (date: DateType) => void
  'focus': (e: FocusEvent, info: any) => void
  'blur': (e: FocusEvent, info: any) => void
  'keydown': (e: KeyboardEvent, preventDefault: VoidFunction) => void
}
export interface TimeRangePickerEmitsProps<DateType = AnyObject> {
  onChange?: TimeRangePickerEmits<DateType>['change']
  'onUpdate:value'?: TimeRangePickerEmits<DateType>['update:value']
  onCalendarChange?: TimeRangePickerEmits<DateType>['calendarChange']
  onPanelChange?: TimeRangePickerEmits<DateType>['panelChange']
  onOpenChange?: TimeRangePickerEmits<DateType>['openChange']
  onOk?: TimeRangePickerEmits<DateType>['ok']
  onFocus?: TimeRangePickerEmits<DateType>['focus']
  onBlur?: TimeRangePickerEmits<DateType>['blur']
  onKeydown?: TimeRangePickerEmits<DateType>['keydown']
}

export interface TimePickerEmitsProps<DateType = AnyObject> {
  onChange?: TimePickerEmits<DateType>['change']
  'onUpdate:value'?: TimePickerEmits<DateType>['update:value']
  onCalendarChange?: TimePickerEmits<DateType>['calendarChange']
  onPanelChange?: TimePickerEmits<DateType>['panelChange']
  onOpenChange?: TimePickerEmits<DateType>['openChange']
  onOk?: TimePickerEmits<DateType>['ok']
  onSelect?: TimePickerEmits<DateType>['select']
  onFocus?: TimePickerEmits<DateType>['focus']
  onBlur?: TimePickerEmits<DateType>['blur']
  onKeydown?: TimePickerEmits<DateType>['keydown']
}

const TimePicker = defineComponent<
  TimePickerProps,
  TimePickerEmits,
  string,
  SlotsType<TimePickerSlots>
>(
  (props, { slots, emit, expose, attrs }) => {
    const {
      variant,
      classes,
      styles,
    } = toPropsRefs(
      props,
      'variant',
      'classes',
      'styles',
    )

    const [mergedVariant] = useVariants('timePicker', variant)

    const mergedProps = computed(() => ({
      ...props,
      variant: mergedVariant.value,
    }))

    const [mergedClassNames, mergedStyles] = useMergedPickerSemantic<TimePickerProps>(
      'timePicker',
      classes,
      styles,
      mergedProps,
    )

    const pickerRef = shallowRef<PickerRef>()

    const onChange = (date: AnyObject | AnyObject[] | null, dateString: string | string[]) => {
      emit('update:value', date)
      emit('change', date, dateString)
    }

    const onCalendarChange = (date: AnyObject | AnyObject[], dateString: string | string[], info: any) => {
      emit('calendarChange', date, dateString, info)
    }

    const onPanelChange = (date: AnyObject, mode: PickerMode) => {
      emit('panelChange', date, mode)
    }

    const onOpenChange = (open: boolean) => {
      emit('openChange', open)
    }

    const onOk = (date: AnyObject | AnyObject[]) => {
      emit('ok', date)
    }

    const onSelect = (date: AnyObject) => {
      emit('select', date)
    }

    const onFocus = (e: FocusEvent, info: any) => {
      emit('focus', e, info)
    }

    const onBlur = (e: FocusEvent, info: any) => {
      emit('blur', e, info)
    }

    const onKeyDown = (e: KeyboardEvent, preventDefault: VoidFunction) => {
      emit('keydown', e, preventDefault)
    }

    const internalRenderExtraFooter = (mode: PickerMode) => {
      const renderSlot = slots.renderExtraFooter
      if (renderSlot) {
        return renderSlot(mode)
      }
      const renderExtraFooter = props.renderExtraFooter
      if (renderExtraFooter) {
        return renderExtraFooter(mode)
      }
      return undefined
    }

    expose({
      focus: (options?: FocusOptions) => pickerRef.value?.focus?.(options),
      blur: () => pickerRef.value?.blur?.(),
      nativeElement: computed(() => pickerRef.value?.nativeElement),
    })

    return () => {
      const {
        renderExtraFooter,
        classes,
        styles,
        variant,
        ...restProps
      } = props

      return (
        <InternalTimePicker
          {...attrs}
          {...restProps}
          ref={pickerRef as any}
          mode={undefined}
          renderExtraFooter={internalRenderExtraFooter as any}
          variant={mergedVariant.value}
          classes={mergedClassNames.value as any}
          styles={mergedStyles.value as any}
          {
            ...{
              onChange,
              onCalendarChange,
              onPanelChange,
              onOpenChange,
              onOk,
              onSelect,
              onFocus,
              onBlur,
              onKeydown: onKeyDown,
            } as any
          }
          v-slots={slots}
        />
      )
    }
  },
  {
    name: 'SueTimePicker',
    inheritAttrs: false,
  },
)

export type MergedTimePicker = typeof TimePicker & {
  RangePicker: typeof RangePicker
  _InternalPanelDoNotUseOrYouWillBeFired: any
}

// We don't care debug panel
/* istanbul ignore next */
const PurePanel = genPurePanel(TimePicker, 'popupAlign', undefined, 'picker')
;(TimePicker as MergedTimePicker)._InternalPanelDoNotUseOrYouWillBeFired = PurePanel
;(TimePicker as MergedTimePicker).RangePicker = RangePicker

;(TimePicker as any).install = (app: App) => {
  app.component(TimePicker.name, TimePicker)
  app.component(RangePicker.name, RangePicker)
}

export default TimePicker as MergedTimePicker

export const TimeRangePicker = RangePicker
