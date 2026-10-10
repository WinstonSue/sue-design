import type { Locale } from './locale'
import * as designWebReact from './index'

interface LocaleModule {
  default: Locale
}

const localeModules = (
  import.meta as ImportMeta & {
    glob<T>(pattern: string, options: { eager: true }): Record<string, T>
  }
).glob<LocaleModule>('./locale/*_*.ts', {
  eager: true,
})

export const locales: Record<string, Locale> = Object.fromEntries(
  Object.entries(localeModules)
    .map(([path, mod]) => {
      const matches = path.match(/\/([A-Za-z]+_[A-Za-z]+)\.ts$/)
      const localeName = matches?.[1]

      if (!localeName)
        return null

      return [localeName, mod.default] as const
    })
    .filter((item): item is readonly [string, Locale] => item !== null),
)

const designWebReactWithLocales = {
  ...designWebReact,
  locales,
}

export default designWebReactWithLocales
