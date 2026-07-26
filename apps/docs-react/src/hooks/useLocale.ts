import { useMemo } from 'react'
import { useLocation } from 'react-router-dom'

type LocaleMap = Record<string, Record<string, string>>

/** Minimal locale hook for upstream _semantic demos (cn / en). */
export default function useLocale(locales: LocaleMap): [Record<string, string>, string] {
  const { pathname } = useLocation()
  const lang = pathname.endsWith('-cn') || pathname.includes('-cn/') ? 'cn' : 'en'
  const locale = useMemo(() => locales[lang] ?? locales.en ?? locales.cn ?? {}, [locales, lang])
  return [locale, lang]
}
