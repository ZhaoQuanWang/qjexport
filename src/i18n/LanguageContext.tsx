import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { translations, languages, type Lang, type Dict } from './translations'
import { brand } from '@/data/site'

type LanguageCtx = {
  lang: Lang
  setLang: (l: Lang) => void
  t: Dict
  rtl: boolean
}

const Ctx = createContext<LanguageCtx | null>(null)

function detectInitial(): Lang {
  // 语言完全由 URL 语言子目录决定（/zh/、/ru/ 等静态页）。
  // 根路径一律英文：不读取 localStorage，也不理会 ?lang= 旧链接，
  // 这样老访客或被分享的链接都不会把英文首页变成中文。
  try {
    const first = window.location.pathname.split('/').filter(Boolean)[0] as Lang | undefined
    if (first && translations[first]) return first
  } catch { /* ignore */ }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang] = useState<Lang>(detectInitial)

  const setLang = (l: Lang) => {
    if (l === lang) return
    // 跳转到该语言的独立静态页。整页导航让搜索引擎能抓到对应语言的页面内容；
    // 附 ?lang= 兼容开发环境（无子目录静态页）并保留当前区块锚点。
    // 站点部署在域名根路径，用绝对路径；从 /ru/ 或 /ru/tools/ 等子目录跳转都正确。
    const hash = window.location.hash || ''
    const dest = l === 'en' ? '/' : `/${l}/`
    window.location.assign(`${dest}?lang=${l}${hash}`)
  }

  useEffect(() => {
    const rtl = languages.find((l) => l.code === lang)?.rtl ?? false
    document.documentElement.lang = lang
    document.documentElement.dir = rtl ? 'rtl' : 'ltr'
    // 搜索摘要跟随语言：切换语言时同步更新 meta description 与 Open Graph 描述
    try {
      const prefix = lang === 'zh' ? brand.shortName : brand.nameEnShort
      const desc = `${prefix} — ${translations[lang].brand.description}`
      const setMeta = (selector: string, attr: 'name' | 'property') => {
        const el = document.querySelector<HTMLMetaElement>(`meta[${attr}="${selector}"]`)
        if (el) el.content = desc
      }
      setMeta('description', 'name')
      setMeta('og:description', 'property')
      setMeta('twitter:description', 'name')
    } catch { /* ignore */ }
    // 浏览器标签标题跟随语言：中文页用中文公司全称，其余语言一律用英文公司全称
    document.title = lang === 'zh'
      ? `青岛瑔璟国际贸易有限公司 · ${translations[lang].brand.slogan}`
      : `Qingdao Quanjing International Trade Co., Ltd. · ${translations[lang].brand.slogan}`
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
