import canUseDom from './core/Dom/canUseDom'
import { isStyleSupport as rcIsStyleSupport } from './core/Dom/styleChecker'

export const canUseDocElement = () => canUseDom() && window.document?.documentElement

export const isStyleSupport = rcIsStyleSupport

export default isStyleSupport
