import type { SlotsType } from 'vue'
import type { ButtonProps, ButtonSlots } from './Button'
import { defineComponent, shallowRef } from 'vue'
import Button from './Button'

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return !!value && typeof (value as PromiseLike<unknown>).then === 'function'
}

export interface ButtonLoadingProps extends Omit<ButtonProps, 'loading' | 'onClick'> {
  onClick?: (event: MouseEvent) => unknown
}

export type ButtonLoadingSlots = ButtonSlots

const ButtonLoading = defineComponent<
  ButtonLoadingProps,
  {},
  string,
  SlotsType<ButtonLoadingSlots>
>(
  (props, { slots, attrs }) => {
    const loading = shallowRef(false)

    const handleClick = (event: MouseEvent) => {
      if (loading.value) {
        return
      }

      const clickHandler = props.onClick ?? (attrs as any).onClick
      const returnValue = clickHandler?.(event)

      if (!isThenable(returnValue)) {
        return
      }

      loading.value = true
      returnValue.then(
        () => {
          loading.value = false
        },
        () => {
          loading.value = false
        },
      )
    }

    return () => {
      const {
        loading: _ignoredLoading,
        onClick: _ignoredOnClick,
        ...buttonProps
      } = props as ButtonLoadingProps & Pick<ButtonProps, 'loading'>
      const {
        loading: _ignoredAttrLoading,
        onClick: _ignoredAttrOnClick,
        ...buttonAttrs
      } = attrs as Record<string, any>

      return (
        <Button
          {...buttonAttrs}
          {...buttonProps}
          loading={loading.value}
          onClick={handleClick}
          v-slots={slots}
        />
      )
    }
  },
  {
    name: 'SueButtonLoading',
    inheritAttrs: false,
  },
)

export default ButtonLoading
