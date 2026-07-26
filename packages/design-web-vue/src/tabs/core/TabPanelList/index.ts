import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, renderList as _renderList, Fragment as _Fragment, openBlock as _openBlock, createElementBlock as _createElementBlock, createVNode as _createVNode, vShow as _vShow, normalizeStyle as _normalizeStyle, withCtx as _withCtx, withDirectives as _withDirectives, createBlock as _createBlock, createCommentVNode as _createCommentVNode, Transition as _Transition, mergeProps as _mergeProps, normalizeClass as _normalizeClass, createElementVNode as _createElementVNode } from "vue"

import type { CSSProperties } from 'vue'
import type { AnimatedConfig, Tab, TabPosition } from '../interface'
import RenderComponent from '../../../_util/core/RenderComponent'
import { getTransitionProps } from '../../../_util/core/utils/transition'
import { computed, reactive, toRefs, watch } from 'vue'
import { useTabContext } from '../TabContext'
import TabPane from './TabPane'

interface TabPanelListProps {
  activeKey: string
  id: string | null
  animated?: AnimatedConfig
  tabPosition?: TabPosition
  destroyOnHidden?: boolean
  bodyStyle?: CSSProperties
  bodyClassName?: string
  contentStyle?: CSSProperties
  contentClassName?: string
}


export default /*@__PURE__*/_defineComponent({
  __name: 'index',
  props: {
    activeKey: { type: String, required: true },
    id: { type: [String, null], required: true },
    animated: { type: Object, required: false },
    tabPosition: { type: String, required: false },
    destroyOnHidden: { type: Boolean, required: false },
    bodyStyle: { type: Object, required: false },
    bodyClassName: { type: String, required: false },
    contentStyle: { type: Object, required: false },
    contentClassName: { type: String, required: false }
  },
  setup(__props: any) {

const props = __props
const { id, activeKey, animated, tabPosition, destroyOnHidden, bodyStyle, bodyClassName, contentStyle, contentClassName } = toRefs(props)

const ctx = useTabContext()
const tabs = computed<Tab[]>(() => ctx?.value.tabs || [])
const prefixCls = computed(() => ctx?.value.prefixCls || '')

const tabPaneAnimated = computed(() => animated.value?.tabPane === true)
const tabPanePrefixCls = computed(() => `${prefixCls.value}-tabpane`)
const transitionProps = computed(() => {
  if (!tabPaneAnimated.value)
    return {}

  if (animated.value?.tabPaneMotion)
    return animated.value.tabPaneMotion
  return getTransitionProps(tabPanePrefixCls.value)
})

function shouldDestroyOnHidden(item: Tab) {
  return !!(!item.forceRender && ((destroyOnHidden.value ?? item.destroyOnHidden) === true))
}

// Track which panes have ever been active, mirroring rc-motion's `renderedRef`:
// once a pane has been visible it stays mounted (keep-alive) unless destroyed.
const visitedKeys = reactive(new Set<string>())
watch(
  activeKey,
  (key) => {
    if (key != null)
      visitedKeys.add(key)
  },
  { immediate: true },
)

// Decide whether a pane's content is mounted, replicating CSSMotion (STATUS_NONE,
// leavedClassName always truthy):
//   active                          -> mounted
//   forceRender                     -> mounted (forceRender wins over destroy)
//   destroyOnHidden && inactive     -> unmounted
//   visited before (keep-alive)     -> mounted
//   never visited (lazy)            -> unmounted
function shouldRender(item: Tab) {
  if (item.key === activeKey.value)
    return true
  if (item.forceRender)
    return true
  if ((destroyOnHidden.value ?? item.destroyOnHidden) === true)
    return false
  return visitedKeys.has(item.key)
}

return (_ctx: any,_cache: any) => {
  return (_openBlock(), _createElementBlock("div", {
    class: _normalizeClass([`${prefixCls.value}-content-holder`])
  }, [
    _createElementVNode("div", {
      class: _normalizeClass([
        `${prefixCls.value}-content`,
        `${prefixCls.value}-content-${_unref(tabPosition)}`,
        { [`${prefixCls.value}-content-animated`]: tabPaneAnimated.value },
        _unref(bodyClassName)]
      ),
      style: _normalizeStyle(_unref(bodyStyle))
    }, [
      (_openBlock(true), _createElementBlock(_Fragment, null, _renderList(tabs.value, (item) => {
        return (_openBlock(), _createElementBlock(_Fragment, {
          key: item.key
        }, [
          (tabPaneAnimated.value)
            ? (_openBlock(), _createBlock(_Transition, _mergeProps({
                key: 0,
                ref_for: true
              }, transitionProps.value), {
                default: _withCtx(() => [
                  (shouldRender(item))
                    ? _withDirectives((_openBlock(), _createBlock(TabPane, {
                        key: 0,
                        id: _unref(id),
                        "prefix-cls": tabPanePrefixCls.value,
                        "tab-key": item.key,
                        animated: tabPaneAnimated.value,
                        active: item.key === _unref(activeKey),
                        style: _normalizeStyle({ ...(_unref(contentStyle) || {}), ...(item.style || {}) }),
                        "class-name": [_unref(contentClassName), item.className, item.key !== _unref(activeKey) && `${tabPanePrefixCls.value}-hidden`]
                      }, {
                        default: _withCtx(() => [
                          _createVNode(_unref(RenderComponent), {
                            render: item.children
                          }, null, 8 /* PROPS */, ["render"])
                        ]),
                        _: 2 /* DYNAMIC */
                      }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["id", "prefix-cls", "tab-key", "animated", "active", "style", "class-name"])), [
                        [_vShow, shouldDestroyOnHidden(item) ? true : (item.key === _unref(activeKey) || item.forceRender)]
                      ])
                    : _createCommentVNode("v-if", true)
                ]),
                _: 2 /* DYNAMIC */
              }, 1040 /* FULL_PROPS, DYNAMIC_SLOTS */))
            : _createCommentVNode("v-if", true),
          (!tabPaneAnimated.value && shouldRender(item))
            ? _withDirectives((_openBlock(), _createBlock(TabPane, {
                key: 1,
                id: _unref(id),
                "prefix-cls": tabPanePrefixCls.value,
                "tab-key": item.key,
                animated: tabPaneAnimated.value,
                active: item.key === _unref(activeKey),
                style: _normalizeStyle({ ...(_unref(contentStyle) || {}), ...(item.style || {}) }),
                "class-name": [_unref(contentClassName), item.className, item.key !== _unref(activeKey) && `${tabPanePrefixCls.value}-hidden`]
              }, {
                default: _withCtx(() => [
                  _createVNode(_unref(RenderComponent), {
                    render: item.children
                  }, null, 8 /* PROPS */, ["render"])
                ]),
                _: 2 /* DYNAMIC */
              }, 1032 /* PROPS, DYNAMIC_SLOTS */, ["id", "prefix-cls", "tab-key", "animated", "active", "style", "class-name"])), [
                [_vShow, shouldDestroyOnHidden(item) ? true : (item.key === _unref(activeKey) || item.forceRender)]
              ])
            : _createCommentVNode("v-if", true)
        ], 64 /* STABLE_FRAGMENT */))
      }), 128 /* KEYED_FRAGMENT */))
    ], 6 /* CLASS, STYLE */)
  ], 2 /* CLASS */))
}
}

})