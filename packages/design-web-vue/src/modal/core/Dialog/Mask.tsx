import type { CSSProperties, HTMLAttributes } from 'vue'
import { classNames } from '../../../_util/core'
import { getTransitionProps } from '../../../_util/core/utils/transition'
import { defineComponent, Transition } from 'vue'

export interface MaskProps {
  prefixCls: string
  visible: boolean
  motionName?: string
  style?: CSSProperties
  maskProps?: HTMLAttributes
  className?: string
}

const Mask = defineComponent<MaskProps>(
  (props) => {
    return () => {
      const {
        maskProps,
        prefixCls,
        className,
        style,
        visible,
        motionName,
      } = props
      return (
        <Transition
          {...getTransitionProps(motionName!)}
          key="mask"
        >
          {visible && (
            <div
              style={[style]}
              class={classNames(`${prefixCls}-mask`, className)}
              {...maskProps}
            />
          )}
        </Transition>
      )
    }
  },
  {
    name: 'Mask',
  },
)

export default Mask
