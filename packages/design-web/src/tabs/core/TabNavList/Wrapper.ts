import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, openBlock as _openBlock, createBlock as _createBlock } from "vue"

import type { TabNavListWrapperProps } from '../interface'
import RenderComponent from '../../../_util/core/RenderComponent'
import { computed, h } from 'vue'
import TabNavList from './index'


export default /*@__PURE__*/_defineComponent({
  ...{
  name: 'TabNavListWrapper',
  inheritAttrs: false,
},
  __name: 'Wrapper',
  props: {
    id: { type: [String, null], required: true },
    tabPosition: { type: String, required: true },
    activeKey: { type: String, required: true },
    rtl: { type: Boolean, required: true },
    animated: { type: Object, required: false },
    extra: { type: [Object, String, Number, null, Boolean, Array], required: false },
    editable: { type: Object, required: false },
    more: { type: Object, required: false },
    mobile: { type: Boolean, required: true },
    tabBarGutter: { type: Number, required: false },
    renderTabBar: { type: Function, required: false },
    style: { type: Object, required: false },
    locale: { type: Object, required: false },
    onTabClick: { type: Function, required: true },
    onTabScroll: { type: Function, required: false },
    getPopupContainer: { type: Function, required: false },
    popupClassName: { type: String, required: false },
    indicator: { type: Object, required: false },
    classNames: { type: Object, required: false },
    styles: { type: Object, required: false },
    className: { type: null, required: false },
    children: { type: Function, required: false }
  },
  setup(__props: any) {



const props = __props

const renderNode = computed(() => {
  const restProps = { ...props }
  delete (restProps as any).renderTabBar

  if (props.renderTabBar) {
    return props.renderTabBar(restProps, TabNavList)
  }

  return h(TabNavList, restProps)
})

return (_ctx: any,_cache: any) => {
  return (_openBlock(), _createBlock(_unref(RenderComponent), { render: renderNode.value }, null, 8 /* PROPS */, ["render"]))
}
}

})