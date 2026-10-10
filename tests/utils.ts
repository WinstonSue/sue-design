import type { Component, VNode } from 'vue'
import type { MountingOptions } from '@vue/test-utils'

import { mount as vueMount } from '@vue/test-utils'
import { defineComponent, nextTick, shallowRef } from 'vue'
import { vi } from 'vitest'

type MountSource = Component | (() => VNode | VNode[] | string | null)

export function mount(source: MountSource, options: MountingOptions<any> = {}) {
  return vueMount(source as any, options as any)
}

export async function flushPromises() {
  for (let index = 0; index < 3; index += 1) {
    await Promise.resolve()
    await nextTick()
  }
}

export async function waitFakeTimer(step = 0, count = 10) {
  for (let i = 0; i < count; i += 1) {
    vi.advanceTimersByTime(step)
    await nextTick()
  }
}

export function waitFor(callback: () => void | Promise<void>) {
  return vi.waitFor(callback)
}

export function sleep(timeout = 0) {
  return new Promise(resolve => setTimeout(resolve, timeout))
}

export async function triggerResize(target: Element | Window = window) {
  target.dispatchEvent(new Event('resize'))
  await nextTick()
}

let realDate: DateConstructor | undefined

export function setMockDate(date: string | number | Date = '2017-09-18T03:30:07.795Z') {
  const fixedDate = new Date(date)
  realDate = realDate ?? Date
  vi.setSystemTime(fixedDate)
}

export function resetMockDate() {
  vi.useRealTimers()
  if (realDate) {
    globalThis.Date = realDate
    realDate = undefined
  }
}

export function renderComposable<T>(composable: () => T) {
  const result = shallowRef<T>()
  const wrapper = mount(defineComponent({
    setup() {
      result.value = composable()
      return () => null
    },
  }))

  return {
    result,
    wrapper,
    unmount: () => wrapper.unmount(),
  }
}
