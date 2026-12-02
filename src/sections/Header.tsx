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
  const { t } = useLanguage()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'border-b border-blue-500/15 bg-white/95 shadow-sm shadow-slate-200/60 backdrop-blur-md' : 'bg-white/70 backdrop-blur-sm'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8 lg:h-24">
        <a href="#home" className="flex shrink-0 items-center gap-3" aria-label="返回首页">
          <img
            src={brand.logo}
            alt="公司标识"
            className="h-12 w-auto max-w-[120px] object-contain sm:h-14 sm:max-w-[150px]"
          />
          <div className="header-brand-divider hidden border-l border-slate-200 pl-3 leading-tight sm:block">
            <div className="whitespace-nowrap text-[14px] font-bold tracking-wide text-slate-900 lg:text-[15px]">{brand.nameZh}</div>
            <div className="mt-0.5 whitespace-nowrap text-[9px] tracking-[0.1em] text-blue-600 lg:text-[10px]">{brand.nameEnShort}</div>
          </div>
        </a>

        <nav className="hidden items-center gap-5 lg:flex xl:gap-7" aria-label="主导航">
          {navKeys.map(({ key, href }) => (
            <a
              key={key}
              href={href}
              className="group relative whitespace-nowrap py-2 text-[13px] font-medium text-slate-600 transition-colors hover:text-blue-700 xl:text-sm"
            >
              {t.nav[key]}
              <span className="absolute inset-x-0 bottom-0.5 h-0.5 origin-left scale-x-0 rounded-full bg-blue-600 transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden sm:block"><LanguageSwitcher /></div>
          <button
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 transition-colors hover:border-blue-400 hover:text-blue-700 lg:hidden"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? '关闭菜单' : '打开菜单'}
            aria-expanded={open}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {open && (
        <nav className="border-t border-blue-500/15 bg-white px-5 py-4 shadow-lg lg:hidden" aria-label="移动端导航">
          <div className="mb-3 sm:hidden"><LanguageSwitcher compact /></div>
          <div className="grid grid-cols-2 gap-2">
            {navKeys.map(({ key, href }) => (
              <a
                key={key}
                href={href}
                onClick={() => setOpen(false)}
                className="whitespace-nowrap rounded-lg px-4 py-2.5 text-sm text-slate-600 transition-colors hover:bg-blue-50 hover:text-blue-700"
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
