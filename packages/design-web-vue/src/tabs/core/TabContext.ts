import type { InjectionKey, Ref } from 'vue'
import type { Tab } from './interface'
import { inject, provide } from 'vue'

export interface TabContextProps {
  tabs: Tab[]
  prefixCls: string
}

const TabContextKey: InjectionKey<Ref<TabContextProps> | null> = Symbol('TabContext')

export function provideTabContext(value: Ref<TabContextProps>) {
  provide(TabContextKey, value)
}

export function useTabContext() {
  return inject(TabContextKey, {} as Ref<TabContextProps>)
}
