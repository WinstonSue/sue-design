import type { FocusEventHandler, KeyboardEventHandler } from '../../_util/core/EventInterface'
import type { VNode } from 'vue'
import type { StarProps } from './Star'
import { clsx } from '../../_util/core'
import useMergedState from '../../_util/core/hooks/useMergedState'
import KeyCode from '../../_util/core/KeyCode'
import pickAttrs from '../../_util/core/pickAttrs'
import { getAttrStyleAndClass } from '../../_util/core/props-util'
import { computed, defineComponent, onMounted, ref } from 'vue'
import Star from './Star'
import useRefs from './useRefs'
import { getOffsetLeft } from './util'

// TODO: Import from other components
export type Direction = 'ltr' | 'rtl'

const defaults = {
  prefixCls: 'vc-rate',
  count: 5,
  allowHalf: false,
  allowClear: true,
  keyboard: true,
  character: '★',
  direction: 'ltr',
  tabIndex: 0,
} as RateProps

export interface RateProps extends Pick<StarProps, 'count' | 'character' | 'characterRender' | 'allowHalf' | 'disabled'> {
  'prefixCls'?: string
  'defaultValue'?: number
  'value'?: number
  'allowClear'?: boolean
  'keyboard'?: boolean
  'direction'?: Direction
  'tabIndex'?: number | string
  'autoFocus'?: boolean
  'onHoverChange'?: (value?: number) => void
  'onChange'?: (value: number) => void
  'onFocus'?: () => void
  'onBlur'?: () => void
  'onKeyDown'?: KeyboardEventHandler
  'onMouseLeave'?: FocusEventHandler
  'onUpdate:value'?: (value: number) => void
  'id'?: string
}

export default defineComponent<RateProps>(
  (props = defaults, { attrs, expose }) => {
    const [setStarRef, starRefs] = useRefs()
    const rateRef = ref<HTMLUListElement | null>(null)

    const triggerFocus = () => {
      if (!props.disabled) {
        rateRef.value?.focus()
      }
    }

    const triggerBlur = () => {
      if (!props.disabled) {
        rateRef.value?.blur()
      }
    }

    expose({
      focus: triggerFocus,
      blur: triggerBlur,
    })

    const [state, setStateValue] = useMergedState(props.defaultValue || 0, {
      value: computed(() => props.value),
    })

    const [cleanedValue, setCleanedValue] = useMergedState<number | null>(null)

    const getStarValue = (index: number, x: number) => {
      const { direction, allowHalf } = props
      const reverse = direction === 'rtl'
      let starValue = index + 1
      if (allowHalf) {
        const starEle = starRefs.value.get(index) as HTMLElement
        const leftDis = getOffsetLeft(starEle)
        const width = starEle.clientWidth
        if (reverse && x - leftDis > width / 2) {
          starValue -= 0.5
        }
        else if (!reverse && x - leftDis < width / 2) {
          starValue -= 0.5
        }
      }
      return starValue
    }

    const changeValue = (nextValue: number) => {
      setStateValue(nextValue)
      props?.onChange?.(nextValue)
    }

    const focused = ref(false)

    const onInternalFocus = () => {
      focused.value = true
      props?.onFocus?.()
    }

    const onInternalBlur = () => {
      focused.value = false
      props?.onBlur?.()
    }

    // =========================== Hover ============================
    const hoverValue = ref<number | null>(null)

    const onHover = (event: MouseEvent, index: number) => {
      const nextHoverValue = getStarValue(index, event.pageX)
      if (nextHoverValue !== cleanedValue.value) {
        hoverValue.value = nextHoverValue
        setCleanedValue(null)
      }
      props?.onHoverChange?.(nextHoverValue)
    }

    const onMouseLeaveCallback = (event?: MouseEvent) => {
      const { disabled } = props
      if (!disabled) {
        hoverValue.value = null
        setCleanedValue(null)
        props?.onHoverChange?.(undefined)
      }
      if (event) {
        props?.onMouseLeave?.(event)
      }
    }

    const onClick = (event: MouseEvent | KeyboardEvent, index: number) => {
      const { allowClear } = props
      const newValue = getStarValue(index, (event as MouseEvent).pageX)
      let isReset = false
      if (allowClear) {
        isReset = newValue === state.value
      }
      onMouseLeaveCallback()
      changeValue(isReset ? 0 : newValue)
      setCleanedValue(isReset ? newValue : null)
    }

    const onInternalKeyDown: KeyboardEventHandler = (event) => {
      const { keyCode } = event
      const value = state.value ?? 0
      const { keyboard, direction, allowHalf } = props
      const count = props.count ?? defaults.count ?? 5
      const reverse = direction === 'rtl'
      const step = allowHalf ? 0.5 : 1

      if (keyboard) {
        if (keyCode === KeyCode.RIGHT && value < count && !reverse) {
          changeValue(value + step)
          event.preventDefault()
        }
        else if (keyCode === KeyCode.LEFT && value > 0 && !reverse) {
          changeValue(value - step)
          event.preventDefault()
        }
        else if (keyCode === KeyCode.RIGHT && value > 0 && reverse) {
          changeValue(value - step)
          event.preventDefault()
        }
        else if (keyCode === KeyCode.LEFT && value < count && reverse) {
          changeValue(value + step)
          event.preventDefault()
        }
      }

      props?.onKeyDown?.(event)
    }

    onMounted(() => {
      const { autoFocus, disabled } = props
      if (autoFocus && !disabled) {
        triggerFocus()
      }
    })

    return () => {
      const {
        count = defaults.count ?? 5,
        allowHalf,
        disabled,
        prefixCls,
        direction,
        character,
        characterRender,
        tabIndex,
        ...restProps
      } = props
      const { className, style, restAttrs } = getAttrStyleAndClass(attrs)
      const classString = clsx(prefixCls, className, {
        [`${prefixCls}-disabled`]: disabled,
        [`${prefixCls}-rtl`]: direction === 'rtl',
      })

      const starNodes = Array.from({ length: count })
        .fill(0)
        .map((_, index) => (
          <Star
            ref={setStarRef(index) as () => VNode}
            index={index}
            count={count}
            disabled={disabled}
            prefixCls={`${prefixCls}-star`}
            allowHalf={allowHalf}
            value={hoverValue.value === null ? state.value : hoverValue.value}
            onClick={onClick}
            onHover={onHover}
            key={index}
            character={character}
            characterRender={characterRender}
            focused={focused.value}
          />
        ))

      return (
        <ul
          id={restProps.id}
          class={classString}
          style={style}
          onMouseleave={onMouseLeaveCallback}
          tabindex={disabled ? -1 : tabIndex}
          onFocus={disabled ? undefined : onInternalFocus}
          onBlur={disabled ? undefined : onInternalBlur}
          onKeydown={disabled ? undefined : onInternalKeyDown}
          ref={rateRef}
          {...pickAttrs(restAttrs, { aria: true, data: true, attr: true })}
        >
          {starNodes}
        </ul>
      )
    }
  },
  {
    inheritAttrs: false,
    name: 'Rate',
  },
)
