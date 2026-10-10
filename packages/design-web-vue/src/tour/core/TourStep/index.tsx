import type { DefaultPanelProps } from './DefaultPanel.tsx'
import { defineComponent } from 'vue'
import { toCssProperties } from '../../../_util/core/props-util'
import DefaultPanel from './DefaultPanel.tsx'

const TourStep = defineComponent<DefaultPanelProps>(
  (props, { attrs }) => {
    return () => {
      const { current, renderPanel } = props
      return (
        <>
          {
            typeof renderPanel === 'function'
              ? (renderPanel({ ...props, ...attrs, style: toCssProperties(attrs.style) ?? props.style }, current!))
              : (<DefaultPanel {...props} />)
          }
        </>
      )
    }
  },
  {
    name: 'TourStep',
    inheritAttrs: false,
  },
)

export default TourStep
