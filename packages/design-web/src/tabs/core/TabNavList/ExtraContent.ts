import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, createVNode as _createVNode, normalizeClass as _normalizeClass, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode } from "vue"

import type { VNodeArrayChildren } from 'vue'
import type { ExtraContentProps, TabBarExtraMap } from '../interface'
import RenderComponent from '../../../_util/core/RenderComponent'
import { ensureValidVNode } from '../../../_util/core/vnode'
import { computed, isVNode, ref, toRefs } from 'vue'


export default /*@__PURE__*/_defineComponent({
  __name: 'ExtraContent',
  props: {
    position: { type: String, required: true },
    prefixCls: { type: String, required: true },
    extra: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true }
  },
  setup(__props: any, { expose: __expose }) {

const props = __props

const { position, prefixCls, extra } = toRefs(props)

const extraContentRef = ref<HTMLDivElement>()

const isValidExtra = computed(() => {
  if (typeof extra.value === 'object' && isVNode(extra.value) && ensureValidVNode(Array.isArray(extra.value) ? extra.value : [extra.value] as unknown as VNodeArrayChildren))
    return true

  if (['string', 'number', 'boolean', 'object'].includes(typeof extra.value))
    return true

  return false
})

const childrenNodes = computed(() => {
  if (!extra.value)
    return null

  let assertExtra: TabBarExtraMap = {}
  // React.isValidElement replace isVNode
  if (typeof extra.value === 'object' && !isVNode(extra.value)
  ) {
    assertExtra = extra.value as TabBarExtraMap
  }
  else {
    assertExtra.right = extra.value
  }

  return position.value === 'right' ? assertExtra.right : assertExtra.left
})

__expose({
  extraContentRef,
})

return (_ctx: any,_cache: any) => {
  return (isValidExtra.value)
    ? (_openBlock(), _createElementBlock("div", {
        key: 0,
        ref_key: "extraContentRef",
        ref: extraContentRef,
        class: _normalizeClass([`${_unref(prefixCls)}-extra-content`])
      }, [
        _createVNode(_unref(RenderComponent), { render: childrenNodes.value }, null, 8 /* PROPS */, ["render"])
      ], 2 /* CLASS */))
    : _createCommentVNode("v-if", true)
}
}

})