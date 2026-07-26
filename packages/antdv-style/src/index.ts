import type { CSSInterpolation } from '@sue/cssinjs'
import type { GlobalToken } from '@sue/design-web-vue'
import type { Component } from 'vue'
import { updateCSS } from '../../cssinjs/src/util/dynamicCSS'
import { theme } from '@sue/design-web-vue'
import { computed, defineComponent, h, inject, provide, ref } from 'vue'

type ClassName = string | null | undefined | false | Record<string, unknown>
type StyleRecord = Record<string, CSSInterpolation | string>

interface StyleUtils {
  token: GlobalToken
  css: (...styles: CSSInterpolation[]) => string
  cx: typeof cx
  cssVar: Record<string, string>
  prefixCls: string
  iconPrefixCls: string
  isDarkMode: boolean
  appearance: string
  responsive: Record<string, string>
  stylish: Record<string, string>
}

const STYLE_KEY = 'data-antdv-style-key'
const styleCache = new Map<string, string>()
let styleId = 0

const ThemeProviderSymbol = Symbol('AntdvStyleThemeProvider')

export const cx = (...classNames: ClassName[]) => {
  return classNames
    .flatMap((className) => {
      if (!className)
        return []
      if (typeof className === 'string')
        return [className]
      return Object.entries(className)
        .filter(([, enabled]) => !!enabled)
        .map(([name]) => name)
    })
    .join(' ')
}

function toKebabCase(key: string) {
  return key
    .replace(/([a-z])([A-Z])/g, '$1-$2')
    .replace(/([a-z])(\d)/g, '$1-$2')
    .replace(/(\d)([A-Z])/g, '$1-$2')
    .toLowerCase()
}

function createCssVarProxy(prefix = 'sue') {
  return new Proxy({}, {
    get(_target, prop: string | symbol) {
      if (typeof prop !== 'string')
        return undefined
      return `var(--${prefix}-${toKebabCase(prop)})`
    },
  }) as Record<string, string>
}

function normalizeValue(value: unknown): string {
  if (typeof value === 'number')
    return `${value}px`
  return String(value)
}

function hyphenateStyle(style: Record<string, unknown>): string {
  return Object.entries(style)
    .filter(([, value]) => value !== null && value !== undefined && value !== false)
    .map(([key, value]) => `${toKebabCase(key)}:${normalizeValue(value)};`)
    .join('')
}

function serializeStyle(style: CSSInterpolation): string {
  if (!style)
    return ''
  if (typeof style === 'string')
    return style
  if (typeof style === 'number' || typeof style === 'boolean')
    return ''
  if (Array.isArray(style))
    return style.map(item => serializeStyle(item)).join('')
  if (typeof style !== 'object')
    return ''

  const declarations: Record<string, unknown> = {}
  const nested: string[] = []

  Object.entries(style as Record<string, unknown>).forEach(([key, value]) => {
    if (value === null || value === undefined || value === false)
      return

    if (key.startsWith('&')) {
      nested.push(`${key}{${serializeStyle(value as CSSInterpolation)}}`)
    }
    else if (key.startsWith('@')) {
      nested.push(`${key}{&{${serializeStyle(value as CSSInterpolation)}}}`)
    }
    else if (typeof value === 'object' && !Array.isArray(value)) {
      nested.push(`${key}{${serializeStyle(value as CSSInterpolation)}}`)
    }
    else {
      declarations[key] = value
    }
  })

  return `${hyphenateStyle(declarations)}${nested.join('')}`
}

function wrapSelector(selector: string, body: string): string {
  return body.replace(/(^|})\s*([^@{}][^{}]*)\{/g, (_match, close: string, nestedSelector: string) => {
    const merged = nestedSelector
      .split(',')
      .map(part => part.trim().replace(/&/g, selector))
      .join(',')
    return `${close}${merged}{`
  }).replace(/^([^@{}][^{}]*)\{/, `${selector}{`)
}

function css(...styles: CSSInterpolation[]) {
  const body = styles.map(style => serializeStyle(style)).join('')
  const cached = styleCache.get(body)
  if (cached)
    return cached

  const className = `antdv-style-${++styleId}`
  const selector = `.${className}`
  const cssText = wrapSelector(selector, `${selector}{${body}}`)
  updateCSS(cssText, className, { mark: STYLE_KEY })
  styleCache.set(body, className)
  return className
}

const cssVar = createCssVarProxy()

export function createStyles<P = void>(
  factory: StyleRecord | ((utils: StyleUtils, props: P) => StyleRecord),
) {
  return (propsOrGetter?: P | (() => P)) => {
    inject(ThemeProviderSymbol, null)
    const tokenRef = theme.useToken().token
    const props = computed(() =>
      typeof propsOrGetter === 'function'
        ? (propsOrGetter as () => P)()
        : propsOrGetter as P,
    )

    const styles = computed(() => {
      const token = tokenRef.value
      const utils: StyleUtils = {
        token,
        css,
        cx,
        cssVar,
        prefixCls: 'sue',
        iconPrefixCls: 'sueicon',
        isDarkMode: false,
        appearance: 'light',
        responsive: {},
        stylish: {},
      }
      const rawStyles = typeof factory === 'function' ? factory(utils, props.value as P) : factory
      return Object.fromEntries(
        Object.entries(rawStyles)
          .map(([key, value]) => [key, typeof value === 'string' ? value : css(value)]),
      )
    })

    return {
      styles: styles.value,
      cx,
      theme: tokenRef.value,
      prefixCls: 'sue',
      iconPrefixCls: 'sueicon',
    }
  }
}

export const ThemeProvider: Component = defineComponent({
  name: 'ThemeProvider',
  setup(_props, { slots }) {
    const provided = ref(true)
    provide(ThemeProviderSymbol, provided)
    return () => slots.default?.()
  },
})

export const StyleProvider = ThemeProvider
export const keyframes = css
export const injectGlobal = (style: CSSInterpolation) => updateCSS(serializeStyle(style), `antdv-style-global-${++styleId}`, { mark: STYLE_KEY })
export const cssVarPrefix = 'sue'
export const useTheme = () => theme.useToken().token
export const useAntdToken = useTheme
export const useAntdTheme = useTheme
export const useAntdStylish = () => computed(() => ({}))
export const useThemeMode = () => ({ themeMode: ref('light'), appearance: ref('light'), isDarkMode: ref(false) })
export const useResponsive = () => ({})
export const createGlobalStyle = (factory: (utils: StyleUtils) => CSSInterpolation) => () => injectGlobal(factory({
  token: theme.useToken().token.value,
  css,
  cx,
  cssVar,
  prefixCls: 'sue',
  iconPrefixCls: 'sueicon',
  isDarkMode: false,
  appearance: 'light',
  responsive: {},
  stylish: {},
}))
export const createStylish = <T extends Record<string, string>>(factory: (utils: StyleUtils) => T) => () => computed(() => factory({
  token: theme.useToken().token.value,
  css,
  cx,
  cssVar,
  prefixCls: 'sue',
  iconPrefixCls: 'sueicon',
  isDarkMode: false,
  appearance: 'light',
  responsive: {},
  stylish: {},
}))
export const createStaticStyles = createStyles
export const createInstance = () => ({ createStyles, ThemeProvider, StyleProvider, css, cx, keyframes, cssVar })
export const tokenToCSSVar = (token: Record<string, unknown>) => hyphenateStyle(Object.fromEntries(
  Object.entries(token).map(([key, value]) => [`--sue-${toKebabCase(key)}`, value]),
))
export const responsive = {}
export const responsiveHelpers = {}
export const px2remTransformer = () => (value: string) => value
export const extractStaticStyle = () => ''

export default {
  ThemeProvider,
  StyleProvider,
  createStyles,
  cx,
  css,
  keyframes,
  cssVar,
}
