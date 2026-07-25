import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, openBlock as _openBlock, createBlock as _createBlock } from "vue"

import type { TabNodeProps } from '../interface'
import { isEmptyElement } from '../../../_util/core/props-util'
import RenderComponent from '../../../_util/core/RenderComponent'
import { computed, h, onMounted, ref, toRefs, watch } from 'vue'
import { genDataNodeKey, getRemovable } from '../utils'


export default /*@__PURE__*/_defineComponent({
  ...{
  name: 'TabNode',
  inheritAttrs: false,
},
  __name: 'TabNode',
  props: {
    id: { type: [String, null], required: true },
    prefixCls: { type: String, required: true },
    tab: { type: Object, required: true },
    active: { type: Boolean, required: true },
    focus: { type: Boolean, required: true },
    closable: { type: Boolean, required: false },
    editable: { type: Object, required: false },
    onClick: { type: Function, required: false },
    onResize: { type: Function, required: false },
    renderWrapper: { type: Function, required: false },
    removeAriaLabel: { type: String, required: false },
    tabCount: { type: Number, required: true },
    currentPosition: { type: Number, required: true },
    removeIcon: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true },
    onKeyDown: { type: Function, required: true },
    onMouseDown: { type: Function, required: true },
    onMouseUp: { type: Function, required: true },
    onFocus: { type: Function, required: true },
    onBlur: { type: Function, required: true },
    style: { type: Object, required: false },
    className: { type: String, required: false },
    classNames: { type: Object, required: false },
    styles: { type: Object, required: false }
  },
  setup(__props: any) {



const props = __props

const btnRef = ref<HTMLElement>()
function setBtnRef(el: unknown) {
  btnRef.value = el as HTMLElement
}

const { prefixCls, tab, closable, active, editable, focus } = toRefs(props)

const removable = computed(() => getRemovable(closable.value, tab.value.closeIcon, editable.value, tab.value.disabled))

const tabPrefix = computed(() => `${prefixCls.value}-tab`)

function onInternalClick(e: MouseEvent | KeyboardEvent) {
  if (tab.value.disabled) {
    return
  }
  props.onClick?.(e)
}

const cls = computed(() => [
  tabPrefix.value,
  props.className,
  props.classNames?.item,
  {
    [`${tabPrefix.value}-with-remove`]: removable.value,
    [`${tabPrefix.value}-active`]: active.value,
    [`${tabPrefix.value}-disabled`]: tab.value.disabled,
    [`${tabPrefix.value}-focus`]: focus.value,
  },
])

const mergedStyle = computed(() => ({
  ...props.styles?.item,
  ...props.style,
}))

function onRemove(event: MouseEvent | KeyboardEvent) {
  event.preventDefault()
  event.stopPropagation()
  editable.value?.onEdit('remove', { key: tab.value.key, event })
}

onMounted(() => {
  watch(() => focus.value, () => {
    if (focus.value && btnRef.value) {
      (btnRef.value).focus()
    }
  }, { immediate: true })
})

const node = computed(() => {
  const btnChildren: any[] = []

  if (focus.value) {
    btnChildren.push(
      h('div', {
        'aria-live': 'polite',
        'style': 'width: 0; height: 0; position: absolute; overflow: hidden; opacity: 0;',
      }, `Tab ${props.currentPosition} of ${props.tabCount}`),
    )
  }

  if (tab.value.icon) {
    btnChildren.push(
      h('span', { class: [`${tabPrefix.value}-icon`] }, [
        h(RenderComponent, { render: tab.value.icon }),
      ]),
    )
  }

  if (tab.value.label) {
    if (typeof tab.value.label === 'string' && !isEmptyElement(tab.value.icon)) {
      btnChildren.push(h('span', {}, tab.value.label))
    }
    else {
      btnChildren.push(tab.value.label)
    }
  }

  const btnNode = h('div', {
    'id': tab.value.id && `${tab.value.id}-tab-${tab.value.key}`,
    'ref': setBtnRef,
    'role': 'tab',
    'aria-selected': active.value,
    'class': [`${tabPrefix.value}-btn`],
    'aria-controls': tab.value.id && `${tab.value.id}-panel-${tab.value.key}`,
    'aria-disabled': tab.value.disabled,
    'tabindex': tab.value.disabled ? undefined : (active.value ? 0 : -1),
    'onClick': (e: any) => {
      e.stopPropagation()
      onInternalClick(e)
    },
    'onKeydown': props.onKeyDown,
    'onMousedown': props.onMouseDown,
    'onMouseup': props.onMouseUp,
    'onFocus': props.onFocus,
    'onBlur': props.onBlur,
  }, btnChildren)

  const children: any[] = [btnNode]

  if (removable.value) {
    children.push(
      h('button', {
        'type': 'button',
        'aria-label': props.removeAriaLabel || 'remove',
        'tabindex': active.value ? 0 : -1,
        'class': [`${tabPrefix.value}-remove`, props.classNames?.remove],
        'style': props.styles?.remove,
        'onClick': (e: any) => {
          e.stopPropagation()
          onRemove(e)
        },
      }, [
        h(RenderComponent, { render: tab.value.closeIcon || (editable.value && editable.value.removeIcon) || '×' }),
      ]),
    )
  }

  return h('div', {
    'key': tab.value.key,
    'data-node-key': genDataNodeKey(tab.value.key),
    'class': cls.value,
    'style': mergedStyle.value,
    'onClick': onInternalClick,
  }, children)
})

const finalNode = computed(() => props.renderWrapper ? props.renderWrapper(node.value) : node.value)

return (_ctx: any,_cache: any) => {
  return (_openBlock(), _createBlock(_unref(RenderComponent), { render: finalNode.value }, null, 8 /* PROPS */, ["render"]))
}
}

})