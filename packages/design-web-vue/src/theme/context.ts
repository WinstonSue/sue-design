import type { Theme } from '@w-sue/cssinjs'
import type { InjectionKey, Ref } from 'vue'

import type { AliasToken, MapToken, OverrideToken, SeedToken } from './interface'
import { computed, defineComponent, inject, provide } from 'vue'
import defaultSeedToken from './themes/seed'

export { default as defaultTheme } from './themes/default/theme'

// ================================ Context =================================
// To ensure snapshot stable. We disable hashed in test env.
export const defaultConfig = {
  token: defaultSeedToken,
  override: { override: defaultSeedToken },
  hashed: false,
}

export type ComponentsToken = {
  [key in keyof OverrideToken]?: OverrideToken[key] & {
    theme?: Theme<SeedToken, MapToken>
  };
}

export interface DesignTokenProviderProps {
  token: Partial<AliasToken>
  theme?: Theme<SeedToken, MapToken>
  components?: ComponentsToken
  /** Just merge `token` & `override` at top to save perf */
  override: { override: Partial<AliasToken> } & ComponentsToken
  hashed?: string | boolean
  cssVar?: { prefix?: string, key?: string }
  csp?: { nonce?: string }
  /**
   * @descCN 开启零运行时模式，不会在运行时产生样式，需要手动引入 CSS 文件。`dist/sue.css` 已包在 `@layer sue` 中，引入时不要再加 `layer(sue)`。
   * @descEN Enable zero-runtime mode, which will not generate style at runtime, need to import additional CSS file. `dist/sue.css` is already wrapped in `@layer sue`; do not add `layer(sue)` on import.
   * @default true
   * @since 6.0.0
   * @example
   * ```tsx
   * import { ConfigProvider } from '@w-sue/design-web-vue';
   * import '@w-sue/design-spec/reset.css';
   * import '@w-sue/design-web-vue/dist/sue.css';
   *
   * const Demo = () => (
   *   <ConfigProvider theme={{ zeroRuntime: true }}>
   *     <App />
   *   </ConfigProvider>
   *);
   * ```
   */
  zeroRuntime?: boolean
}
export const DesignTokenContextKey: InjectionKey<Ref<DesignTokenProviderProps>> = Symbol('DesignTokenContext')

export function useDesignTokenProvide(props: Ref<DesignTokenProviderProps>) {
  provide(DesignTokenContextKey, props)
}

export const DesignTokenProvider = defineComponent(
  (props, { slots }) => {
    const designToken = computed(() => props.value)
    useDesignTokenProvide(designToken)
    return () => {
      return slots?.default?.()
    }
  },
  {
    props: ['value'],
  },
)

export function useDesignToken() {
  return inject(DesignTokenContextKey, computed(() => defaultConfig))
}
