import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, createVNode as _createVNode, normalizeClass as _normalizeClass, normalizeStyle as _normalizeStyle, openBlock as _openBlock, createElementBlock as _createElementBlock } from "vue"

const _hoisted_1 = ["id", "tabindex", "aria-labelledby", "aria-hidden"]

import type { TabPaneProps } from '../interface'
import RenderComponent from '../../../_util/core/RenderComponent'
import { ensureValidVNode } from '../../../_util/core/vnode'
import { computed, ref, useSlots } from 'vue'


export default /*@__PURE__*/_defineComponent({
  ...{
  name: 'TabPane',
  inheritAttrs: false,
},
  __name: 'TabPane',
  props: {
    tab: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true },
    className: { type: null, required: false },
    style: { type: Object, required: false },
    disabled: { type: Boolean, required: false },
    children: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true },
    forceRender: { type: Boolean, required: false },
    closable: { type: Boolean, required: false },
    closeIcon: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true },
    icon: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true },
    prefixCls: { type: String, required: false },
    tabKey: { type: String, required: false },
    id: { type: [String, null], required: false },
    animated: { type: Boolean, required: false },
    active: { type: Boolean, required: false },
    destroyOnHidden: { type: Boolean, required: false }
  },
  setup(__props: any) {





const slots = useSlots()
const childrenNode = computed(() => ensureValidVNode(slots.default?.() || []))

const TabPaneRef = ref<HTMLDivElement>()
const hasContent = computed(() => childrenNode.value && childrenNode.value?.length > 0)

return (_ctx: any,_cache: any) => {
  return (_openBlock(), _createElementBlock("div", {
    id: __props.id && `${__props.id}-panel-${__props.tabKey}`,
    ref_key: "TabPaneRef",
    ref: TabPaneRef,
    role: "tabpanel",
    tabindex: __props.active && hasContent.value ? 0 : -1,
    "aria-labelledby": __props.id && `${__props.id}-tab-${__props.tabKey}`,
    "aria-hidden": !__props.active,
    style: _normalizeStyle(__props.style),
    class: _normalizeClass([__props.prefixCls, __props.active && `${__props.prefixCls}-active`, __props.className])
  }, [
    _createVNode(_unref(RenderComponent), { render: childrenNode.value }, null, 8 /* PROPS */, ["render"])
  ], 14 /* CLASS, STYLE, PROPS */, _hoisted_1))
}
}

})