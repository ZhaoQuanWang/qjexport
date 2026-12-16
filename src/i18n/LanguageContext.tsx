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
// 换用新键：旧版曾把中文写入 localStorage，导致老访客进来仍是中文界面。
// 新键让所有人首次访问都拿到默认英文；之后手动切换的选择会正常记住。
const STORAGE_KEY = 'qj-site-lang-v2'

function detectInitial(): Lang {
  // 1) 独立语言路径优先，例如 /ru/ 、/ar/ （供搜索引擎抓取的静态页）
  try {
    const first = window.location.pathname.split('/').filter(Boolean)[0] as Lang | undefined
    if (first && translations[first]) return first
  } catch { /* ignore */ }
  // 2) 兼容旧的 ?lang= 参数链接
  try {
    const fromUrl = new URLSearchParams(window.location.search).get('lang') as Lang | null
    if (fromUrl && translations[fromUrl]) return fromUrl
  } catch { /* ignore */ }
  try {
    const saved = localStorage.getItem(STORAGE_KEY) as Lang | null
    if (saved && translations[saved]) return saved
  } catch { /* ignore */ }
  // 面向海外客户，首次访问默认英文；用户手动切换后由 localStorage 记住选择
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang] = useState<Lang>(detectInitial)

  const setLang = (l: Lang) => {
    if (l === lang) return
    // 跳转到该语言的独立静态页。整页导航让搜索引擎能抓到对应语言的页面内容；
    // 附 ?lang= 兼容开发环境（无子目录静态页）并保留当前区块锚点。
    try { localStorage.setItem(STORAGE_KEY, l) } catch { /* ignore */ }
    const base = import.meta.env.BASE_URL || '/'
    const hash = window.location.hash || ''
    const dest = l === 'en' ? base : `${base.replace(/\/$/, '')}/${l}/`
    window.location.assign(`${dest}?lang=${l}${hash}`)
  }

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, lang) } catch { /* ignore */ }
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
