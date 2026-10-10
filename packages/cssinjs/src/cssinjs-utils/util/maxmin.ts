import { unit } from '../../util'

function genMaxMin(type: 'js'): {
  max: typeof Math.max
  min: typeof Math.min
}
function genMaxMin(type: 'css'): {
  max: (...args: (string | number)[]) => string
  min: (...args: (string | number)[]) => string
}
function genMaxMin(type: 'css' | 'js') {
  if (type === 'js') {
    return {
      max: Math.max,
      min: Math.min,
    }
  }

  return {
    max: (...args: (string | number)[]) => `max(${args.map(value => unit(value)).join(',')})`,
    min: (...args: (string | number)[]) => `min(${args.map(value => unit(value)).join(',')})`,
  }
}

export default genMaxMin
