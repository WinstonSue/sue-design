import type { DialogProps } from './core'
import type { AppContext, AriaAttributes, CSSProperties } from 'vue'
import type { MaskType, SemanticClassNamesType, SemanticStylesType } from '../_util/hooks'
import type { ClosableType } from '../_util/hooks/useClosable'
import type { Breakpoint } from '../_util/responsiveObserver'
import type { VueNode } from '../_util/type'
import type { ButtonProps, LegacyButtonType } from '../button'
import type { DirectionType } from '../config-provider/context'
import type { FocusableConfig, OmitFocusType } from '../drawer/useFocusable.ts'

export type ModalSemanticName = keyof ModalSemanticClassNames & keyof ModalSemanticStyles

export interface ModalSemanticClassNames {
  root?: string
  header?: string
  body?: string
  container?: string
  title?: string
  wrapper?: string
  mask?: string
  /**
   * @since 1.3.0 (mirrors ant-design#57264)
   */
  close?: string
}

export interface ModalSemanticStyles {
  root?: CSSProperties
  header?: CSSProperties
  body?: CSSProperties
  container?: CSSProperties
  title?: CSSProperties
  wrapper?: CSSProperties
  mask?: CSSProperties
  /**
   * @since 1.3.0
   */
  close?: CSSProperties
}

export type ModalClassNamesType = SemanticClassNamesType<ModalProps, ModalSemanticClassNames>

export type ModalStylesType = SemanticStylesType<ModalProps, ModalSemanticStyles>

interface ModalCommonProps
  extends Omit<
    DialogProps,
    'footer'
    | 'width'
    | 'onClose'
    | 'animation'
    | 'maskAnimation'
    | 'transitionName'
    | 'maskTransitionName'
    | 'mask'
    | 'classNames'
    | 'styles'
    | 'modalRender'
    | 'dialogAria'
    | 'rootStyle'
    | 'style'
    | OmitFocusType
  >
{
  closable?: boolean | (Exclude<ClosableType, boolean> & { onClose?: () => void, afterClose?: () => void })
  classes?: ModalClassNamesType
  styles?: ModalStylesType
}

type getContainerFunc = () => HTMLElement

export interface ModalProps extends ModalCommonProps, Pick<AriaAttributes, 'aria-label' | 'aria-labelledby' | 'aria-describedby'> {
  /** Whether the modal dialog is visible or not */
  open?: boolean
  /** The modal dialog's title */
  title?: VueNode
  afterClose?: () => void
  /** Callback when the animation ends when Modal is turned on and off */
  afterOpenChange?: (open: boolean) => void
  /** Centered Modal */
  centered?: boolean
  /** Width of the modal dialog */
  width?: string | number | Partial<Record<Breakpoint, string | number>>
  /** Force render Modal */
  forceRender?: boolean
  /**
   * @since 5.25.0
   */
  destroyOnHidden?: boolean
  wrapClassName?: string
  maskTransitionName?: string
  transitionName?: string
  getContainer?: string | HTMLElement | getContainerFunc | false
  zIndex?: number
  mask?: MaskType
  keyboard?: boolean
  wrapProps?: any
  prefixCls?: string
  closeIcon?: VueNode
  modalRender?: (node: any) => any
  focusTriggerAfterClose?: boolean
  mousePosition?: MousePosition
  /**
   * @since 5.18.0
   */
  loading?: boolean
  focusable?: FocusableConfig
}

export type ModalEmits = {
  /** Specify a function that will be called when a user clicks mask, close button on top right, or presses Esc key */
  'cancel': (e: MouseEvent | KeyboardEvent) => void
  'update:open': (open: boolean) => void
}

export interface ModalSlots {
  title?: () => any
  closeIcon?: () => any
  modalRender?: (node: any) => any
  default?: () => any
}

export type ModalFuncFooter
  = VueNode | ((params: { originNode: VueNode, extra: { OkBtn: any, CancelBtn: any } }) => any)

export interface ModalFuncProps extends ModalCommonProps {
  prefixCls?: string
  class?: string
  open?: boolean
  title?: VueNode
  content?: VueNode
  // TODO: find out exact types
  onOk?: (...args: any[]) => any
  onCancel?: (...args: any[]) => any
  onClose?: DialogProps['onClose']
  afterClose?: () => void
  okButtonProps?: ButtonProps
  cancelButtonProps?: ButtonProps
  centered?: boolean
  width?: string | number
  okText?: VueNode
  okType?: LegacyButtonType
  cancelText?: VueNode
  icon?: VueNode
  mask?: MaskType
  zIndex?: number
  okCancel?: boolean
  style?: CSSProperties
  wrapClassName?: string
  type?: 'info' | 'success' | 'error' | 'warn' | 'warning' | 'confirm'
  keyboard?: boolean
  getContainer?: string | HTMLElement | getContainerFunc | false
  autoFocusButton?: null | 'ok' | 'cancel'
  transitionName?: string
  maskTransitionName?: string
  direction?: DirectionType
  closeIcon?: VueNode
  footer?: ModalFuncFooter
  modalRender?: ModalProps['modalRender']
  focusTriggerAfterClose?: boolean
  appContext?: AppContext
}
export interface ModalLocale {
  okText: string
  cancelText: string
  justOkText: string
}
export type MousePosition = { x: number, y: number } | null
