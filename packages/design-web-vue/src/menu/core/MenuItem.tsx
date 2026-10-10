import type { HTMLAttributes } from 'vue'
import type { ItemData, MenuItemType } from './interface.ts'
import Overflow from '../overflow'
import { clsx, warning } from '../../_util/core'
import KeyCode from '../../_util/core/KeyCode'
import omit from '../../_util/core/omit'
import { toCssProperties } from '../../_util/core/props-util'
import { toPropsRefs } from '../../_util/core/props-util'
import { computed, defineComponent, shallowRef, watch } from 'vue'
import { useMenuId } from './context/IdContext.tsx'
import { useMenuContext } from './context/MenuContext.tsx'
import { useFullPath, useMeasure } from './context/PathContext.tsx'
import { usePrivateContext } from './context/PrivateContext.ts'
import useActive from './hooks/useActive.ts'
import useDirectionStyle from './hooks/useDirectionStyle.ts'
import Icon from './Icon.tsx'

export interface MenuItemProps extends Omit<MenuItemType, 'label' | 'key'> {
  /** @private Internal filled key. Do not set it directly */
  eventKey?: string

  /** @private Do not use. Private warning empty usage */
  warnKey?: boolean

  /** @private Origin item config from items prop */
  itemData?: ItemData

  onKeyDown?: (e: KeyboardEvent) => void
  onFocus?: (e: FocusEvent) => void
  role?: string
}

// Since Menu event provide the `info.item` which point to the MenuItem node instance.
// We have to use class component here.
// This should be removed from doc & api in future.
const LegacyMenuItem = defineComponent<{
  elementRef?: any
}>(
  (props, { slots, attrs }) => {
    return () => {
      const { title, ...restProps } = attrs
      const { elementRef } = props
      const passedProps = omit(restProps, [
        'eventKey',
        'popupClassName',
        'popupOffset',
        'onTitleClick',
      ])

      return (
        <Overflow.Item
          {...{
            ...passedProps,
            title: typeof title === 'string' ? title : undefined,
            ref: elementRef,
          } as any}
        >
          {slots?.default?.()}
        </Overflow.Item>
      )
    }
  },
  {
    name: 'LegacyMenuItem',
    inheritAttrs: false,
  },
)

/**
 * Real Menu Item component
 */

const InternalMenuItem = defineComponent<MenuItemProps>(
  (props, { slots, attrs }) => {
    const { eventKey } = toPropsRefs(props, 'eventKey')
    const domDataId = useMenuId(eventKey as any)
    const menuContext = useMenuContext()
    const privateContext = usePrivateContext()
    const legacyMenuItemRef = shallowRef()
    const elementRef = shallowRef<HTMLLIElement>()
    const mergedDisabled = computed(() => props.disabled ?? menuContext?.value?.disabled)
    const connectedKeys = useFullPath(eventKey as any)
    // ================================ Warn ================================
    if (process.env.NODE_ENV !== 'production' && props.warnKey) {
      warning(false, 'MenuItem should not leave undefined `key`.')
    }
    // ============================= Info =============================
    const getEventInfo = (e: MouseEvent | KeyboardEvent) => {
      // If itemData exists (items mode), use it; otherwise build from props (children mode)
      const itemData: ItemData = props.itemData || {
        key: eventKey.value || '',
        label: slots?.default?.(),
        itemIcon: props.itemIcon,
        extra: props.extra,
        title: typeof attrs.title === 'string' ? attrs.title : undefined,
      }

      return {
        key: eventKey.value,
        keyPath: connectedKeys.value,
        domEvent: e,
        itemData,
      }
    }

    // ============================ Active ============================
    const ret = useActive(
      eventKey as any,
      mergedDisabled as any,
      props?.onMouseEnter,
      props?.onMouseLeave,
    )
    const active = ret.active

    // ============================ Select ============================
    const selected = computed(() => !!menuContext?.value?.selectedKeys?.includes?.(eventKey.value as any))

    // ======================== DirectionStyle ========================
    const directionStyle = useDirectionStyle(computed(() => connectedKeys.value.length))

    // ============================ Events ============================
    const onInternalClick = (e: MouseEvent) => {
      if (mergedDisabled.value) {
        return
      }
      const info = getEventInfo(e)

      props?.onClick?.(info as any)
      menuContext?.value?.onItemClick?.(info as any)
    }

    const onInternalKeyDown = (e: KeyboardEvent) => {
      props?.onKeyDown?.(e)
      if (e.which === KeyCode.ENTER) {
        const info = getEventInfo(e)

        // Legacy. Key will also trigger click event
        props?.onClick?.(info as any)
        menuContext?.value?.onItemClick?.(info as any)
      }
    }

    /**
     * Used for accessibility. Helper will focus element without key board.
     * We should manually trigger an active
     */
    const onInternalFocus = (e: FocusEvent) => {
      menuContext?.value?.onActive?.(eventKey.value as any)
      props?.onFocus?.(e)
    }
    // ============================ Render ============================
    return () => {
      const { role, disabled, itemIcon, ...restProps } = props
      const optionRoleProps: HTMLAttributes = {}
      if (role === 'option') {
        optionRoleProps['aria-selected'] = selected.value
      }

      const {
        prefixCls,
        overflowDisabled,
        itemIcon: contextItemIcon,
      } = menuContext?.value ?? {}

      // ============================= Icon =============================
      const mergedItemIcon = itemIcon || contextItemIcon
      const itemCls = `${prefixCls}-item`
      const activeProps = {
        onMouseenter: ret.onMouseEnter,
        onMouseleave: ret.onMouseLeave,
      }

      // Internally re-dispatched handlers must not also be spread onto the DOM
      // node: Vue `mergeProps` stacks same-name listeners (unlike JSX override
      // in rc-menu), so the user callback would fire twice — once with the raw
      // event and once via the internal info dispatch.
      let renderNode = (
        <LegacyMenuItem
          ref={legacyMenuItemRef}
          elementRef={elementRef}
          role={role === null ? 'none' : role || 'menuitem'}
          tabIndex={disabled ? null : -1}
          data-menu-id={overflowDisabled && domDataId.value ? null : domDataId.value}
          {...omit({ ...restProps, ...attrs }, [
            'extra',
            'onClick',
            'onKeyDown',
            'onFocus',
            'onMouseEnter',
            'onMouseLeave',
            'class',
          ])}
          {...activeProps}
          {...optionRoleProps as any}
          component="li"
          aria-disabled={disabled}
          style={[
            directionStyle.value,
            props?.style,
          ]}
          className={clsx(
            itemCls,
            {
              [`${itemCls}-active`]: active.value,
              [`${itemCls}-selected`]: selected.value,
              [`${itemCls}-disabled`]: mergedDisabled.value,
            },
            props.class,
          )}
          onClick={onInternalClick}
          onKeydown={onInternalKeyDown}
          onFocus={onInternalFocus}
        >
          {slots?.default?.()}
          <Icon
            props={{
              ...props,
              isSelected: selected.value,
            }}
            icon={mergedItemIcon}
          />
        </LegacyMenuItem>
      )
      if (privateContext._internalRenderMenuItem) {
        renderNode = privateContext._internalRenderMenuItem(renderNode, props, { selected: selected.value })
      }
      return renderNode
    }
  },
  {
    name: 'InternalMenuItem',
    inheritAttrs: false,
  },
)

const MenuItem = defineComponent<MenuItemProps>(
  (props, { slots, attrs }) => {
    const { eventKey } = toPropsRefs(props, 'eventKey')
    // ==================== Record KeyPath ====================
    const measure = useMeasure()
    const connectedKeyPath = useFullPath(eventKey as any)
    watch(
      [connectedKeyPath],
      (_n, _o, onCleanup) => {
        if (measure) {
          measure.registerPath(eventKey.value!, connectedKeyPath.value as any)
        }
        onCleanup(() => {
          measure?.unregisterPath(eventKey.value!, connectedKeyPath.value as any)
        })
      },
      {
        immediate: true,
      },
    )
    return () => {
      if (measure) {
        return null
      }
      // ======================== Render ========================
      const { class: _class, style: attrStyle, ...restAttrs } = attrs
      return (
        <InternalMenuItem
          {...{ ...restAttrs, ...props, style: props.style ?? toCssProperties(attrStyle) }}
          v-slots={slots}
        />
      )
    }
  },
  {
    name: 'MenuItem',
    inheritAttrs: false,
  },
)

export default MenuItem
