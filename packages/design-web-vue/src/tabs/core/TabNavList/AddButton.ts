import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, createVNode as _createVNode, normalizeClass as _normalizeClass, normalizeStyle as _normalizeStyle, openBlock as _openBlock, createElementBlock as _createElementBlock, createCommentVNode as _createCommentVNode } from "vue"

const _hoisted_1 = ["aria-label"]

import type { AddButtonProps } from '../interface'
import { RenderComponent } from '../../../_util/core'
import { ref, toRefs } from 'vue'


export default /*@__PURE__*/_defineComponent({
  ...{
  name: 'AddButton',
  inheritAttrs: false,
},
  __name: 'AddButton',
  props: {
    prefixCls: { type: String, required: true },
    editable: { type: Object, required: false },
    locale: { type: Object, required: false },
    style: { type: Object, required: false }
  },
  setup(__props: any, { expose: __expose }) {



const props = __props

const { prefixCls, editable, locale, style } = toRefs(props)

const buttonRef = ref<HTMLButtonElement>()

function handleClick(event: MouseEvent) {
  editable.value?.onEdit('add', { event })
}

__expose({
  buttonRef,
})

return (_ctx: any,_cache: any) => {
  return (_unref(editable) && _unref(editable).showAdd !== false)
    ? (_openBlock(), _createElementBlock("button", {
        key: 0,
        ref_key: "buttonRef",
        ref: buttonRef,
        type: "button",
        class: _normalizeClass(`${_unref(prefixCls)}-nav-add`),
        style: _normalizeStyle(_unref(style)),
        "aria-label": _unref(locale)?.addAriaLabel || 'Add tab',
        onClick: handleClick
      }, [
        _createVNode(_unref(RenderComponent), {
          render: _unref(editable).addIcon || '+'
        }, null, 8 /* PROPS */, ["render"])
      ], 14 /* CLASS, STYLE, PROPS */, _hoisted_1))
    : _createCommentVNode("v-if", true)
}
}

})