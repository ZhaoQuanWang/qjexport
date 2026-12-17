import { useEffect, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { brand } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import type { Dict } from '@/i18n/translations'

// 导航项 key 与翻译字段的映射
const navKeys: { key: keyof Dict['nav']; href: string }[] = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'process', href: '#process' },
  { key: 'cars', href: '#cars' },
  { key: 'parts', href: '#parts' },
  { key: 'tools', href: '#tools' },
  { key: 'news', href: '#news' },
  { key: 'contact', href: '#contact' },
]

export function Header() {
  const { t, lang } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // 中文页显示中文公司名；英文及小语种用短英文名，避免与导航重叠（完整英文名见页脚和浏览器标题）
  const isZh = lang === 'zh'
  const nameFull = isZh ? brand.nameZh : brand.nameEnShort
  const nameShort = isZh ? brand.shortName : brand.nameEnShort

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-brand-500/15 bg-white/95 shadow-sm shadow-slate-200/60 backdrop-blur-md' : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:h-24 lg:gap-6">
        <a href="#home" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="返回首页">
          <img
            src={brand.logo}
            alt="公司标识"
            className="h-9 w-auto max-w-[70px] shrink-0 object-contain sm:h-14 sm:max-w-[150px]"
            fetchPriority="high"
            decoding="async"
          />
          <div className="min-w-0 leading-tight">
            {/* 手机：短名，允许折行，保证任何语言都能完整显示 */}
            <div className="max-w-[124px] break-words text-[10px] font-bold leading-[1.25] tracking-wide text-slate-900 sm:hidden">
              {nameShort}
            </div>
            {/* 平板：公司全称（无平铺导航，空间充足） */}
            <div className="hidden whitespace-nowrap text-[12px] font-bold tracking-wide text-slate-900 sm:block lg:hidden">
              {nameFull}
            </div>
            {/* 窄桌面 1024–1279：用简称，避免与平铺导航重叠 */}
            <div className="hidden whitespace-nowrap text-[11px] font-bold tracking-wide text-slate-900 lg:block xl:hidden">
              {nameShort}
            </div>
            {/* 大屏桌面 ≥1280：公司全称 */}
            <div className="hidden whitespace-nowrap text-[14px] font-bold tracking-wide text-slate-900 xl:block">
              {nameFull}
            </div>
          </div>
        </a>

        {/* 桌面空间充足：导航平铺 */}
        <nav className="hidden items-center gap-3 lg:flex xl:gap-6" aria-label="主导航">
          {navKeys.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="group relative whitespace-nowrap py-2 text-xs font-medium text-slate-600 transition-colors hover:text-brand-800 xl:text-sm"
            >
              {t.nav[key]}
              <span className="absolute inset-x-0 bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-gradient-to-r from-brand-700 to-gold-500 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        {/* 语言切换常驻顶栏；折叠菜单按钮仅在手机与平板出现 */}
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-brand-400 hover:text-brand-700 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 二级菜单：仅手机与平板，从右上角展开 */}
      {open && (
        <nav
          className="absolute right-4 top-full z-50 mt-2 w-[min(92vw,560px)] rounded-2xl border border-brand-500/15 bg-white p-4 shadow-xl shadow-slate-300/50 lg:hidden"
          aria-label="网站导航"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
            {navKeys.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="whitespace-nowrap rounded-lg px-3 py-2.5 text-center text-sm text-slate-600 transition-colors hover:bg-brand-50 hover:text-brand-700"
              >
                {t.nav[key]}
              </a>
            ))}
          </div>
        </nav>
      )}
    </header>
  )
}
