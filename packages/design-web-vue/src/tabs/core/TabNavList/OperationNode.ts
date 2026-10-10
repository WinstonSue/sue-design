import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, createVNode as _createVNode, normalizeClass as _normalizeClass, normalizeStyle as _normalizeStyle, createElementVNode as _createElementVNode, mergeProps as _mergeProps, withCtx as _withCtx, openBlock as _openBlock, createBlock as _createBlock, createCommentVNode as _createCommentVNode, createElementBlock as _createElementBlock } from "vue"

const _hoisted_1 = ["id", "aria-controls", "aria-expanded"]

import type { Component, CSSProperties, VNodeChild } from 'vue'
import type { VueNode } from '../../../_util/core/type'
import type { MoreProps } from '../interface'
import DropDown from '../../../dropdown/core'
import Menu from '../../../menu/core'
import { clsx } from '../../../_util/core'
import KeyCode from '../../../_util/core/KeyCode'
import RenderComponent from '../../../_util/core/RenderComponent'
import { computed, h, ref, toRefs, useTemplateRef, watch } from 'vue'
import { getRemovable } from '../utils'
import AddButton from './AddButton'

export default /*@__PURE__*/_defineComponent({
  __name: 'OperationNode',
  props: {
    prefixCls: { type: String, required: true },
    className: { type: null, required: false },
    style: { type: Object, required: false },
    id: { type: [String, null], required: true },
    tabs: { type: Array, required: true },
    rtl: { type: Boolean, required: true },
    tabBarGutter: { type: Number, required: false },
    activeKey: { type: String, required: true },
    mobile: { type: Boolean, required: true },
    more: { type: Object, required: false, default: () => ({}) as MoreProps },
    editable: { type: Object, required: false },
    locale: { type: Object, required: false },
    removeAriaLabel: { type: String, required: false },
    onTabClick: { type: Function, required: true },
    tabMoving: { type: Boolean, required: false },
    getPopupContainer: { type: Function, required: false },
    popupClassName: { type: String, required: false },
    popupStyle: { type: Object, required: false },
    classNames: { type: Object, required: false },
    styles: { type: Object, required: false }
  },
  setup(__props: any, { expose: __expose }) {

const props = __props

const MenuItem = Menu.Item

const { more: moreProps, tabBarGutter, getPopupContainer, popupStyle, popupClassName, rtl, removeAriaLabel, onTabClick, locale, mobile, id, prefixCls, editable, style, className } = toRefs(props)

const open = ref(false)
const selectedKey = ref<string | null>(null)
const operationNodeRef = useTemplateRef<HTMLDivElement>('operationNodeRef')

const popupId = computed(() => `${id.value}-more-popup`)
const dropdownPrefix = computed(() => `${prefixCls.value}-dropdown`)
const selectedItemId = computed(() => selectedKey.value !== null ? `${popupId.value}-${selectedKey.value}` : null)
const dropdownAriaLabel = computed(() => locale.value?.dropdownAriaLabel)

function onRemoveTab(event: MouseEvent | KeyboardEvent, key: string) {
  event.preventDefault()
  event.stopPropagation()

  editable.value && editable.value.onEdit('remove', { key, event })
}

const menuNode = computed(() => {
  return h(Menu as Component, {
    'prefixCls': `${dropdownPrefix.value}-menu`,
    'id': popupId.value,
    'tabIndex': -1,
    'role': 'listbox',
    'aria-activedescendant': selectedItemId.value,
    'selectedKeys': selectedKey.value ? [selectedKey.value] : undefined,
    'aria-label': dropdownAriaLabel.value !== undefined ? dropdownAriaLabel.value : 'expanded dropdown',
    'onClick': ({ key, domEvent }: { key: string, domEvent: MouseEvent | KeyboardEvent }) => {
      onTabClick.value?.(key, domEvent)
      open.value = false
    },
  }, {
    default: () => props.tabs.map((tab: { closable?: boolean, closeIcon?: VueNode, disabled?: boolean, key: string, label?: VNodeChild }) => {
      const { closable, closeIcon, disabled, key, label } = tab
      const removable = getRemovable(closable, closeIcon, editable.value, disabled)
      return h(MenuItem, {
        'key': key,
        'id': `${popupId.value}-${key}`,
        'role': 'option',
        'aria-controls': id.value && `${id.value}-panel-${key}`,
        'disabled': disabled,
      }, {
        default: () => [
          h('span', {}, [label as VNodeChild]),
          removable
            ? h('button', {
                'type': 'button',
                'aria-label': removeAriaLabel.value || 'remove',
                'tabindex': 0,
                'class': clsx(`${dropdownPrefix.value}-menu-item-remove`, props.classNames?.remove),
                'style': props.styles?.remove,
                'onClick': (e: MouseEvent | KeyboardEvent) => {
                  e.stopPropagation()
                  onRemoveTab(e, key)
                },
              }, [(closeIcon || editable.value?.removeIcon || '×') as VNodeChild])
            : null,
        ],
      })
    }),
  })
})

const overlayClassName = computed(() => {
  return clsx({
    [popupClassName.value!]: popupClassName.value,
    [`${dropdownPrefix.value}-rtl`]: rtl.value,
  })
})

const moreIconNode = computed(() => moreProps.value?.icon || 'More')

const moreStyle = computed(() => {
  const style: CSSProperties = {
    marginInlineStart: tabBarGutter.value ? `${tabBarGutter.value}px` : '0px',
  }
  if (!props.tabs.length) {
    style.visibility = 'hidden'
    style.order = 1
  }

  return style
})

function selectOffset(offset: -1 | 1) {
  const enabledTabs = props.tabs.filter((tab: { disabled?: boolean, key?: string }) => !tab.disabled)
  let selectedIndex = enabledTabs.findIndex((tab: { key?: string }) => tab.key === selectedKey.value) || 0
  const len = enabledTabs.length

  for (let i = 0; i < len; i += 1) {
    selectedIndex = (selectedIndex + offset + len) % len
    const tab = enabledTabs[selectedIndex]
    if (!tab.disabled) {
      selectedKey.value = tab.key
      return
    }
  }
}

function onKeyDown(e: KeyboardEvent) {
  const { which } = e

  if (!open.value) {
    if ([KeyCode.DOWN, KeyCode.SPACE, KeyCode.ENTER].includes(which)) {
      open.value = true
      e.preventDefault()
    }
    return
  }

  switch (which) {
    case KeyCode.UP:
      selectOffset(-1)
      e.preventDefault()
      break
    case KeyCode.DOWN:
      selectOffset(1)
      e.preventDefault()
      break
    case KeyCode.ESC:
      open.value = false

      break
    case KeyCode.SPACE:
    case KeyCode.ENTER:
      if (selectedKey.value !== null) {
        onTabClick.value?.(selectedKey.value, e)
      }
      break
  }
}

watch(() => open.value, (visible) => {
  if (!visible) {
    selectedKey.value = null
  }
})

watch([() => selectedItemId.value, () => selectedKey.value], () => {
  if (selectedItemId.value) {
    const ele = document.getElementById(selectedItemId.value)
    if (ele?.scrollIntoView) {
      ele.scrollIntoView(false)
    }
  }
})

__expose({
  operationNodeRef,
})

return (_ctx: any,_cache: any) => {
  return (_openBlock(), _createElementBlock("div", {
    ref_key: "operationNodeRef",
    ref: operationNodeRef,
    class: _normalizeClass([`${_unref(prefixCls)}-nav-operations`, _unref(className)]),
    style: _normalizeStyle(_unref(style))
  }, [
    (!_unref(mobile))
      ? (_openBlock(), _createBlock(_unref(DropDown), _mergeProps({
          key: 0,
          "prefix-cls": dropdownPrefix.value,
          overlay: menuNode.value,
          visible: __props.tabs.length ? open.value : false,
          "overlay-class-name": overlayClassName.value,
          "overlay-style": _unref(popupStyle),
          "mouse-enter-delay": 0.1,
          "mouse-leave-delay": 0.1,
          "get-popup-container": _unref(getPopupContainer)
        }, _unref(moreProps), {
          onVisibleChange: _cache[0] || (_cache[0] = ($event: any) => (open.value = $event))
        }), {
          default: _withCtx(() => [
            _createElementVNode("button", {
              id: `${_unref(id)}-more`,
              type: "button",
              class: _normalizeClass(`${_unref(prefixCls)}-nav-more`),
              style: _normalizeStyle(moreStyle.value),
              "aria-haspopup": "listbox",
              "aria-controls": popupId.value,
              "aria-expanded": open.value,
              onKeydown: onKeyDown
            }, [
              _createVNode(_unref(RenderComponent), { render: moreIconNode.value }, null, 8 /* PROPS */, ["render"])
            ], 46 /* CLASS, STYLE, PROPS, NEED_HYDRATION */, _hoisted_1)
          ]),
          _: 1 /* STABLE */
        }, 16 /* FULL_PROPS */, ["prefix-cls", "overlay", "visible", "overlay-class-name", "overlay-style", "get-popup-container"]))
      : _createCommentVNode("v-if", true),
    _createVNode(AddButton, {
      "prefix-cls": _unref(prefixCls),
      locale: _unref(locale),
      editable: _unref(editable)
    }, null, 8 /* PROPS */, ["prefix-cls", "locale", "editable"])
  ], 6 /* CLASS, STYLE */))
}
}

})