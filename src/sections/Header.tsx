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

  // 中文页显示中文公司名，其余 8 种语言一律显示英文公司名
  const isZh = lang === 'zh'
  const nameFull = isZh ? brand.nameZh : brand.nameEn
  const nameShort = isZh ? brand.shortName : brand.nameEnShort

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-blue-500/15 bg-white/95 shadow-sm shadow-slate-200/60 backdrop-blur-md' : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-8 lg:h-24">
        <a href="#home" className="flex min-w-0 items-center gap-2 sm:gap-3" aria-label="返回首页">
          <img
            src={brand.logo}
            alt="公司标识"
            className="h-9 w-auto max-w-[70px] shrink-0 object-contain sm:h-14 sm:max-w-[150px]"
          />
          <div className="min-w-0 leading-tight">
            {/* 手机：短名，允许折行，保证任何语言都能完整显示 */}
            <div className="max-w-[124px] break-words text-[10px] font-bold leading-[1.25] tracking-wide text-slate-900 sm:hidden">
              {nameShort}
            </div>
            {/* 平板与桌面：公司全称 */}
            <div className="hidden whitespace-nowrap text-[12px] font-bold tracking-wide text-slate-900 sm:block lg:text-[15px]">
              {nameFull}
            </div>
          </div>
        </a>

        {/* 语言切换与导航入口在所有设备上常驻顶栏 */}
        <div className="flex shrink-0 items-center gap-2">
          <LanguageSwitcher compact />
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* 二级菜单：所有设备统一从右上角展开 */}
      {open && (
        <nav
          className="absolute right-4 top-full z-50 mt-2 w-[min(92vw,560px)] rounded-2xl border border-blue-500/15 bg-white p-4 shadow-xl shadow-slate-300/50 lg:right-8"
          aria-label="网站导航"
        >
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
            {navKeys.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="whitespace-nowrap rounded-lg px-3 py-2.5 text-center text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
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
