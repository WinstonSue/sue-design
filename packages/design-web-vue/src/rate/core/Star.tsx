import type { VueNode } from '../../_util/core/type'
import KeyCode from '../../_util/core/KeyCode'
import { cloneVNode, computed, defineComponent, isVNode } from 'vue'

export interface StarProps {
  value?: number
  index?: number
  prefixCls?: string
  allowHalf?: boolean
  disabled?: boolean
  character?: ((props: StarProps) => any) | VueNode
  characterRender?: ((origin: any, props: StarProps) => any)
  onClick?: (e: MouseEvent | KeyboardEvent, index: number) => void
  onHover?: (e: MouseEvent, index: number) => void
  focused?: boolean
  count?: number
}

function cloneCharacterNode(node: any): any {
  if (Array.isArray(node)) {
    return node.map(item => isVNode(item) ? cloneVNode(item) : item)
  }

  return isVNode(node) ? cloneVNode(node) : node
}

export default defineComponent<StarProps>(
  (props) => {
    const onHover = (e: MouseEvent) => {
      props?.onHover?.(e, props.index ?? 0)
    }
    const onClick = (e: MouseEvent) => {
      props?.onClick?.(e, props.index ?? 0)
    }
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.keyCode === KeyCode.ENTER) {
        props?.onClick?.(e, props.index ?? 0)
      }
    }

    const cls = computed(() => {
      const { prefixCls, allowHalf, focused } = props
      const index = props.index ?? 0
      const value = props.value ?? 0
      const starValue = index + 1
      let className = prefixCls
      if (value === 0 && index === 0 && focused) {
        className += ` ${prefixCls}-focused`
      }
      else if (allowHalf && value + 0.5 >= starValue && value < starValue) {
        className += ` ${prefixCls}-half ${prefixCls}-active`
        if (focused) {
          className += ` ${prefixCls}-focused`
        }
      }
      else {
        if (starValue <= value) {
          className += ` ${prefixCls}-full`
        }
        else {
          className += ` ${prefixCls}-zero`
        }
        if (starValue === value && focused) {
          className += ` ${prefixCls}-focused`
        }
      }
      return className
    })

    return () => {
      const {
        disabled,
        prefixCls,
        characterRender,
        character,
        index,
        count,
        value,
      } = props
      const characterNode = typeof character === 'function'
        ? (character as any)({
            disabled,
            prefixCls,
            index,
            count,
            value,
          })
        : character
      const firstCharacterNode = cloneCharacterNode(characterNode)
      const secondCharacterNode = cloneCharacterNode(characterNode)
      let star = (
        <li class={cls.value}>
          <div
            onClick={disabled ? undefined : onClick}
            onKeydown={disabled ? undefined : onKeyDown}
            onMousemove={disabled ? undefined : onHover}
            role="radio"
            aria-checked={(value ?? 0) > (index ?? 0) ? 'true' : 'false'}
            aria-posinset={(index ?? 0) + 1}
            aria-setsize={count}
            tabindex={disabled ? -1 : 0}
          >
            <div class={`${prefixCls}-first`}>{firstCharacterNode}</div>
            <div class={`${prefixCls}-second`}>{secondCharacterNode}</div>
          </div>
        </li>
      )
      if (characterRender) {
        star = characterRender(star, props)
      }
      return star
    }
  },
  {
    name: 'RateStar',
    inheritAttrs: false,
  },
)
