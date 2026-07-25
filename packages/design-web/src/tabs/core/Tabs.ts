import { defineComponent as _defineComponent } from 'vue'
import { unref as _unref, mergeProps as _mergeProps, createVNode as _createVNode, openBlock as _openBlock, createElementBlock as _createElementBlock } from "vue"

const _hoisted_1 = ["id"]

import type { TabsProps } from './interface'
import { clsx } from '../../_util/core'
import useMergedState from '../../_util/core/hooks/useMergedState'
import isMobile from '../../_util/core/isMobile'
import omit from '../../_util/core/omit'
import { computed, nextTick, onMounted, ref, toRefs, watch } from 'vue'
import useAnimateConfig from './hooks/useAnimateConfig'
import { provideTabContext } from './TabContext'
import TabNavListWrapper from './TabNavList/Wrapper'
import TabPanelList from './TabPanelList/index'
import { getUUid, setUUid } from './utils'


export default /*@__PURE__*/_defineComponent({
  ...{
  name: 'Tabs',
},
  __name: 'Tabs',
  props: {
    prefixCls: { type: String, required: false, default: 'vc-tabs' },
    className: { type: String, required: false },
    style: { type: Object, required: false },
    classNames: { type: Object, required: false },
    styles: { type: Object, required: false },
    id: { type: [String, null], required: false },
    items: { type: Array, required: false },
    activeKey: { type: String, required: false },
    defaultActiveKey: { type: String, required: false },
    direction: { type: String, required: false },
    animated: { type: [Boolean, Object], required: false, default: undefined },
    renderTabBar: { type: Function, required: false },
    tabBarExtraContent: { type: [Object, String, Number, null, Boolean, Array], required: false, skipCheck: true },
    tabBarGutter: { type: Number, required: false },
    tabBarStyle: { type: Object, required: false },
    tabPosition: { type: String, required: false, default: 'top' },
    destroyOnHidden: { type: Boolean, required: false, default: undefined },
    onChange: { type: Function, required: false },
    onTabClick: { type: Function, required: false },
    onTabScroll: { type: Function, required: false },
    editable: { type: Object, required: false },
    getPopupContainer: { type: Function, required: false },
    locale: { type: Object, required: false },
    more: { type: Object, required: false },
    popupClassName: { type: String, required: false },
    indicator: { type: Object, required: false }
  },
  setup(__props: any) {



const props = __props

const { id, items, direction, defaultActiveKey, tabPosition, editable, locale, tabBarGutter, more, animated, styles, prefixCls, className, activeKey, tabBarStyle, tabBarExtraContent, destroyOnHidden, renderTabBar, onChange, onTabClick, onTabScroll, getPopupContainer, popupClassName, indicator, classNames: tabsClassNames } = toRefs(props)

const restProps = computed(() => {
  return omit(props, [
    'id',
    'prefixCls',
    'className',
    'items',
    'direction',
    'activeKey',
    'defaultActiveKey',
    'editable',
    'animated',
    'tabPosition',
    'tabBarGutter',
    'tabBarStyle',
    'tabBarExtraContent',
    'locale',
    'more',
    'destroyOnHidden',
    'renderTabBar',
    'onChange',
    'onTabClick',
    'onTabScroll',
    'getPopupContainer',
    'popupClassName',
    'indicator',
    'classNames',
    'styles',
  ])
})

const tabs = computed(() => (items.value || []).filter(item => item && typeof item === 'object' && 'key' in item))

const rtl = computed(() => direction.value === 'rtl')

// FIXME:
const mergedAnimated = computed(() => useAnimateConfig(animated.value))
// ======================== Mobile ========================
const mobile = ref(false)
onMounted(() => {
  mobile.value = isMobile()
})

// ====================== Active Key ======================
const defaultKey = computed(() => defaultActiveKey.value ?? tabs.value[0]?.key)
const [mergedActiveKey, setMergedActiveKey] = useMergedState('', {
  defaultValue: activeKey.value ?? defaultKey.value,
  // @ts-expect-error: `toRef`
  value: activeKey,
})

const activeIndex = ref(tabs.value.findIndex(item => item.key === mergedActiveKey.value))

const tabKeyStr = computed(() => tabs.value.map(tab => tab.key).join('_'))

watch([tabKeyStr, mergedActiveKey, activeIndex], async () => {
  await nextTick()
  activeIndex.value = tabs.value.findIndex(item => item.key === mergedActiveKey.value)
  let newActiveIndex = tabs.value.findIndex(tab => tab.key === mergedActiveKey.value)
  if (newActiveIndex === -1) {
    newActiveIndex = Math.max(0, Math.min(activeIndex.value, tabs.value.length - 1))
    setMergedActiveKey(tabs.value[newActiveIndex]?.key)
  }
  activeIndex.value = newActiveIndex
}, { immediate: true })

// ===================== Accessibility ====================
const [mergedId, setMergedId] = useMergedState(null as string | null, {
  // @ts-expect-error: `toRef`
  value: id.value,
})

// Async generate id to avoid ssr mapping failed
onMounted(() => {
  const uuid = getUUid()
  setMergedId(`vc-tabs-${process.env.NODE_ENV === 'test' ? 'test' : uuid}`)
  setUUid(uuid + 1)
})

// ======================== Events ========================
function onInternalTabClick(key: string, e: MouseEvent | KeyboardEvent) {
  onTabClick.value?.(key, e)
  const isActiveChanged = key !== mergedActiveKey.value
  setMergedActiveKey(key)
  if (isActiveChanged) {
    onChange.value?.(key)
  }
}

// ======================== Render ========================
const sharedProps = computed(() => ({
  id: mergedId.value as string,
  activeKey: mergedActiveKey.value,
  animated: mergedAnimated.value,
  tabPosition: tabPosition.value,
  rtl: rtl.value,
  mobile: mobile.value,
}))

const tabNavBarProps = computed(() => {
  return {
    ...sharedProps.value,
    editable: editable.value,
    locale: locale.value,
    more: more.value,
    tabBarGutter: tabBarGutter.value,
    onTabClick: onInternalTabClick,
    onTabScroll: onTabScroll.value,
    extra: tabBarExtraContent.value,
    style: tabBarStyle.value!,
    getPopupContainer: getPopupContainer.value,
    popupClassName: clsx([popupClassName.value, tabsClassNames.value?.popup]),
    indicator: indicator.value,
    styles: styles.value,
    classNames: tabsClassNames.value,
  }
})

const memoizedValue = computed(() => {
  return { tabs: tabs.value, prefixCls: prefixCls.value }
})

const tabRef = ref<HTMLDivElement>()

provideTabContext(memoizedValue)

return (_ctx: any,_cache: any) => {
  return (_openBlock(), _createElementBlock("div", _mergeProps({
    id: _unref(id)!,
    ref_key: "tabRef",
    ref: tabRef,
    class: [
      _unref(prefixCls),
      `${_unref(prefixCls)}-${_unref(tabPosition)}`,
      {
        [`${_unref(prefixCls)}-mobile`]: mobile.value,
        [`${_unref(prefixCls)}-editable`]: _unref(editable),
        [`${_unref(prefixCls)}-rtl`]: rtl.value,
      },
      _unref(className),
    ]
  }, restProps.value), [
    _createVNode(TabNavListWrapper, _mergeProps(tabNavBarProps.value, {
      "render-tab-bar": _unref(renderTabBar)!
    }), null, 16 /* FULL_PROPS */, ["render-tab-bar"]),
    _createVNode(TabPanelList, _mergeProps({ "destroy-on-hidden": _unref(destroyOnHidden) }, sharedProps.value, {
      "body-style": _unref(styles)?.body,
      "body-class-name": _unref(tabsClassNames)?.body,
      "content-style": _unref(styles)?.content,
      "content-class-name": _unref(tabsClassNames)?.content,
      animated: mergedAnimated.value
    }), null, 16 /* FULL_PROPS */, ["destroy-on-hidden", "body-style", "body-class-name", "content-style", "content-class-name", "animated"])
  ], 16 /* FULL_PROPS */, _hoisted_1))
}
}

})