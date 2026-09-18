import { SueIcon } from '../../_util/icon'
import { Calendar, Clock } from '@lucide/vue'
import type { PickerMode } from '../core'
import type { VueNode } from '../../_util/type'
import { defineComponent } from 'vue'
import { TIME } from './constant'

export interface SuffixIconProps {
  picker?: PickerMode
  hasFeedback?: boolean
  feedbackIcon?: VueNode
  suffixIcon?: VueNode
}

const SuffixIcon = defineComponent<SuffixIconProps>(
  (props) => {
    return () => {
      const { picker, hasFeedback, feedbackIcon, suffixIcon } = props
      if (suffixIcon === null || suffixIcon === false) {
        return null
      }
      if (suffixIcon === true || suffixIcon === undefined) {
        return (
          <>
            {picker === TIME
              ? <SueIcon icon={Clock} aria-hidden="true" />
              : <SueIcon icon={Calendar} aria-hidden="true" />}
            {hasFeedback ? feedbackIcon : null}
          </>
        )
      }

      return suffixIcon as any
    }
  },
  {
    name: 'SuePickerSuffixIcon',
  },
)

export default SuffixIcon
