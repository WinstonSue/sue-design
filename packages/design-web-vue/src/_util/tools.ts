import type { Ref } from 'vue'
import { classNames } from './core'
import { filterEmpty } from './core/props-util'
import { toRef } from 'vue'

export function isVueComponentType(val: any) {
  if (typeof val !== 'function') {
    return false
  }
  // Vue SFC / declared functional components.
  if (
    !!val.displayName
    || !!val.setup
    || !!val.render
    || val.inheritAttrs === false
    || typeof val.__name === 'string'
    || val.props != null
  ) {
    return true
  }
  // Lucide Vue icons are anonymous FCs: (props, { slots }) => h(Icon, { ...props, icon }, ...)
  const src = Function.prototype.toString.call(val)
  return val.length >= 2 && src.includes('{ slots }') && src.includes('icon')
}

export function getSlotPropFn(slots: any, props: any, key: string) {
  // TODO: 需要考虑 function slot
  const fn = slots[key] || props[key]
  if (typeof fn === 'function' && !isVueComponentType(fn)) {
    return fn
  }
  return () => [fn]
}

export function getSlotPropsFnRun(slots: any, props: any, key: string, isNull = true, params?: any) {
  const fn = getSlotPropFn(slots, props, key)
  if (typeof fn === 'function') {
    let node = fn?.(params)
    if (!Array.isArray(node)) {
      node = [node]
    }
    if (node && node.length === 1 && node[0] === null) {
      return null
    }
    const nodes = filterEmpty(node).filter(node => node !== undefined && node !== null)
    if (nodes.length) {
      if (nodes.length === 1) {
        return nodes[0]
      }
      return nodes
    }
    return isNull ? null : undefined
  }
  return fn
}

export function toPropsRefs<T extends Record<string, any>, K extends keyof T>(obj: T, ...args: K[]) {
  const _res: Record<any, any> = {}
  args.forEach((key) => {
    _res[key] = toRef(obj, key)
  })
  return _res as { [key in K]-?: Ref<T[key]> }
}

export const clsx = classNames
