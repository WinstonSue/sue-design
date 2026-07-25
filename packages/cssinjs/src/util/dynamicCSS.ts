import canUseDom from './canUseDom'

const APPEND_ORDER = 'data-vc-order'
const APPEND_PRIORITY = 'data-vc-priority'
const MARK_KEY = 'vc-util-key'

export type ContainerType = Element | ShadowRoot
export type Prepend = boolean | 'queue'
export type AppendType = 'prependQueue' | 'append' | 'prepend'

interface Options {
  attachTo?: ContainerType
  csp?: { nonce?: string }
  prepend?: Prepend
  priority?: number
  mark?: string
}

const containerCache = new Map<ContainerType, Node & ParentNode>()

function getMark({ mark }: Options = {}) {
  if (mark)
    return mark.startsWith('data-') ? mark : `data-${mark}`

  return MARK_KEY
}

function getContainer(option: Options) {
  if (option.attachTo)
    return option.attachTo

  return document.querySelector('head') || document.body
}

function getOrder(prepend?: Prepend): AppendType {
  if (prepend === 'queue')
    return 'prependQueue'

  return prepend ? 'prepend' : 'append'
}

function findStyles(container: ContainerType) {
  return Array.from(
    (containerCache.get(container) || container).children,
  ).filter(node => node.tagName === 'STYLE') as HTMLStyleElement[]
}

export function injectCSS(css: string, option: Options = {}) {
  if (!canUseDom())
    return null

  const { csp, prepend, priority = 0 } = option
  const mergedOrder = getOrder(prepend)
  const isPrependQueue = mergedOrder === 'prependQueue'
  const styleNode = document.createElement('style')

  styleNode.setAttribute(APPEND_ORDER, mergedOrder)

  if (isPrependQueue && priority)
    styleNode.setAttribute(APPEND_PRIORITY, `${priority}`)

  if (csp?.nonce)
    styleNode.nonce = csp.nonce

  styleNode.innerHTML = css

  const container = getContainer(option)
  const { firstChild } = container

  if (prepend) {
    if (isPrependQueue) {
      const existStyle = findStyles(container).filter((node) => {
        if (!['prepend', 'prependQueue'].includes(node.getAttribute(APPEND_ORDER) || ''))
          return false

        const nodePriority = Number(node.getAttribute(APPEND_PRIORITY) || 0)
        return priority >= nodePriority
      })

      if (existStyle.length) {
        container.insertBefore(styleNode, existStyle[existStyle.length - 1].nextSibling)
        return styleNode
      }
    }

    container.insertBefore(styleNode, firstChild)
  }
  else {
    container.appendChild(styleNode)
  }

  return styleNode
}

function findExistNode(key: string, option: Options = {}) {
  const container = getContainer(option)

  return findStyles(container).find(
    node => node.getAttribute(getMark(option)) === key,
  )
}

export function removeCSS(key: string, option: Options = {}) {
  if (!canUseDom())
    return null

  const existNode = findExistNode(key, option)
  if (existNode)
    getContainer(option).removeChild(existNode)
}

function syncRealContainer(container: ContainerType, option: Options) {
  const cachedRealContainer = containerCache.get(container)

  if (!cachedRealContainer || !document.contains(cachedRealContainer)) {
    const placeholderStyle = injectCSS('', option)
    if (!placeholderStyle)
      return

    const { parentNode } = placeholderStyle
    if (parentNode)
      containerCache.set(container, parentNode)

    container.removeChild(placeholderStyle)
  }
}

export function clearContainerCache() {
  containerCache.clear()
}

export function updateCSS(css: string, key: string, option: Options = {}) {
  if (!canUseDom())
    return null

  const container = getContainer(option)
  syncRealContainer(container, option)

  const existNode = findExistNode(key, option)

  if (existNode) {
    if (option.csp?.nonce && existNode.nonce !== option.csp.nonce)
      existNode.nonce = option.csp.nonce

    if (existNode.innerHTML !== css)
      existNode.innerHTML = css

    return existNode
  }

  const newNode = injectCSS(css, option)
  newNode?.setAttribute(getMark(option), key)
  return newNode
}
