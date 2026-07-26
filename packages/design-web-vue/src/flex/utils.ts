import type { CSSProperties } from 'vue'
import type { FlexProps } from './interface'
import { classNames } from '../_util/core'

export const flexWrapValues: CSSProperties['flexWrap'][] = ['wrap', 'nowrap', 'wrap-reverse']

export const justifyContentValues: CSSProperties['justifyContent'][] = [
  'flex-start',
  'flex-end',
  'start',
  'end',
  'center',
  'space-between',
  'space-around',
  'space-evenly',
  'stretch',
  'normal',
  'left',
  'right',
]

export const alignItemsValues: CSSProperties['alignItems'][] = [
  'center',
  'start',
  'end',
  'flex-start',
  'flex-end',
  'self-start',
  'self-end',
  'baseline',
  'normal',
  'stretch',
]

export const flexContainerValues = ['full', 'fixed', 'fill'] as const

function genClsWrap(prefixCls: string, props: FlexProps) {
  const wrap = props.wrap === true ? 'wrap' : props.wrap
  return {
    [`${prefixCls}-wrap-${wrap}`]: wrap && flexWrapValues.includes(wrap),
  }
}

function genClsAlign(prefixCls: string, props: FlexProps) {
  const alignCls: Record<PropertyKey, boolean> = {}
  alignItemsValues.forEach((cssKey) => {
    alignCls[`${prefixCls}-align-${cssKey}`] = props.align === cssKey
  })
  alignCls[`${prefixCls}-align-stretch`] = !props.align && !!props.vertical
  return alignCls
}

function genClsJustify(prefixCls: string, props: FlexProps) {
  const justifyCls: Record<PropertyKey, boolean> = {}
  justifyContentValues.forEach((cssKey) => {
    justifyCls[`${prefixCls}-justify-${cssKey}`] = props.justify === cssKey
  })
  return justifyCls
}

function genClsContainer(prefixCls: string, props: FlexProps) {
  return {
    [`${prefixCls}-container-${props.container}`]:
      !!props.container && flexContainerValues.includes(props.container),
  }
}

function createFlexClassNames(prefixCls: string, props: FlexProps) {
  return classNames({
    ...genClsWrap(prefixCls, props),
    ...genClsAlign(prefixCls, props),
    ...genClsJustify(prefixCls, props),
    ...genClsContainer(prefixCls, props),
  })
}

export default createFlexClassNames
