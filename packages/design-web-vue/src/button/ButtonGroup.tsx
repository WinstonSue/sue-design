import type { PropType } from 'vue'
import type { ButtonProps } from './Button'
import type { SizeType } from '../config-provider/SizeContext'
import { computed, defineComponent, shallowRef } from 'vue'
import Space from '../space'
import Button from './Button'

export type ButtonGroupConfirmSize = SizeType | 'default'

export type ButtonGroupConfirmButtonProps = Omit<ButtonProps, 'loading' | 'onClick'>

export interface ButtonGroupConfirmProps {
  onConfirm?: () => unknown
  onCancel?: () => void
  confirmText?: string
  cancelText?: string
  size?: ButtonGroupConfirmSize
  confirmProps?: ButtonGroupConfirmButtonProps
  cancelProps?: ButtonProps
}

export interface ButtonGroupComponent {
  Confirm: typeof ButtonGroupConfirm
}

function normalizeSize(size?: ButtonGroupConfirmSize): SizeType {
  return size === 'default' ? undefined : size
}

function isThenable(value: unknown): value is PromiseLike<unknown> {
  return !!value && typeof (value as PromiseLike<unknown>).then === 'function'
}

export const ButtonGroupConfirm = defineComponent({
  name: 'SueButtonGroupConfirm',
  inheritAttrs: false,
  props: {
    onConfirm: {
      type: Function as PropType<() => unknown>,
    },
    onCancel: {
      type: Function as PropType<() => void>,
    },
    confirmText: {
      type: String as PropType<string>,
      default: '确定',
    },
    cancelText: {
      type: String as PropType<string>,
      default: '取消',
    },
    size: {
      type: String as PropType<ButtonGroupConfirmSize>,
      default: 'default',
    },
    confirmProps: {
      type: Object as PropType<ButtonGroupConfirmButtonProps>,
    },
    cancelProps: {
      type: Object as PropType<ButtonProps>,
    },
  },
  setup(props, { attrs }) {
    const inheritedSize = computed(() => normalizeSize(props.size))
    const confirmLoading = shallowRef(false)

    const handleCancel = () => {
      if (confirmLoading.value) {
        return
      }
      props.onCancel?.()
    }

    const handleConfirm = () => {
      if (confirmLoading.value) {
        return
      }

      const returnValue = props.onConfirm?.()
      if (!isThenable(returnValue)) {
        return
      }

      confirmLoading.value = true
      returnValue.then(
        () => {
          confirmLoading.value = false
        },
        () => {
          confirmLoading.value = false
        },
      )
    }

    return () => {
      const {
        onClick: _ignoredCancelOnClick,
        ...cancelProps
      } = props.cancelProps ?? {}
      const {
        loading: _ignoredConfirmLoading,
        onClick: _ignoredConfirmOnClick,
        ...confirmProps
      } = props.confirmProps as (ButtonGroupConfirmButtonProps & Pick<ButtonProps, 'loading' | 'onClick'>) ?? {}

      return (
        <Space size={8} {...attrs}>
          <Button
            size={inheritedSize.value}
            {...cancelProps}
            disabled={confirmLoading.value || cancelProps.disabled}
            onClick={handleCancel}
          >
            {props.cancelText}
          </Button>
          <Button
            type="primary"
            size={inheritedSize.value}
            {...confirmProps}
            loading={confirmLoading.value}
            onClick={handleConfirm}
          >
            {props.confirmText}
          </Button>
        </Space>
      )
    }
  },
})

const ButtonGroup = {
  Confirm: ButtonGroupConfirm,
} as ButtonGroupComponent

export default ButtonGroup
