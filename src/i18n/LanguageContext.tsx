import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, languages, type Lang, type Dict } from './translations'

type LanguageCtx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
  rtl: boolean
}

const Ctx = createContext<LanguageCtx | null>(null)
const STORAGE_KEY = 'qj-site-lang'

function detectInitial(): Lang {
  // URL 参数优先，便于分享指定语言的链接
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang') as Lang | null
    if (fromUrl && translations[fromUrl]) return fromUrl
  } catch { /* ignore */ }
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null
    if (saved && translations[saved]) return saved
  } catch { /* ignore */ }
  return 'zh'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(detectInitial)

  const setLang = (l: Lang) => setLangState(l)

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
    const rtl = languages.find((l) => l.code === lang)?.rtl ?? false
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    // 同步 URL 参数，方便分享指定语言版本的链接
    try {
      const url = new URL(window.location.href)
      if (url.searchParams.get('lang') !== lang) {
        url.searchParams.set('lang', lang)
        window.history.replaceState(null, '', url.toString())
      }
    } catch { /* ignore */ }
  }, [lang])

  const value = useMemo<LanguageCtx>(() => ({
    lang,
    setLang,
    t: translations[lang],
    rtl: languages.find((l) => l.code === lang)?.rtl ?? false,
  }), [lang])

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>
}

export function useLanguage() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useLanguage must be used within LanguageProvider')
  return ctx
}
