import type { Key } from '../../_util/core/type'
import type { Ref } from 'vue'
import { getDOM } from '../../_util/core/Dom/findDOMNode'
import { onBeforeUpdate, ref } from 'vue'

export type RefsValue = Map<Key, any>
type UseRef = [(key: Key) => (el: any) => void, Ref<RefsValue>]
function useRefs(): UseRef {
  const refs = ref<RefsValue>(new Map())

  const setRef = (key: Key) => (el: any) => {
    refs.value.set(key, getDOM(el))
  }
  onBeforeUpdate(() => {
    refs.value = new Map()
  })
  return [setRef, refs]
}

export default useRefs
