import type { InjectionKey, Ref } from 'vue'
import type { ConfirmCancelBtnProps } from './components/ConfirmCancelBtn'
import type { ConfirmOkBtnProps } from './components/ConfirmOkBtn'
import { inject, provide, ref } from 'vue'

export type ModalContextProps = ConfirmOkBtnProps
  & ConfirmCancelBtnProps

const ModalContextKey: InjectionKey<Ref<ModalContextProps>> = Symbol('ModalContext')

export function useModalContext() {
  return inject(ModalContextKey, ref({}) as Ref<ModalContextProps>)
}

export function useModalProvider(value: Ref<ModalContextProps>) {
  provide(ModalContextKey, value)
}
