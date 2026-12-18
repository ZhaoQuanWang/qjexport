import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react'
import { brand, contact, carCategories } from '@/data/site'
import { geoLinks } from '@/data/geoLinks'
import { useLanguage } from '@/i18n/LanguageContext'
import { useQrModal } from '@/components/QrModal'
import type { Dict } from '@/i18n/translations'

const navKeys: { key: keyof Dict['nav']; href: string }[] = [
  { key: 'home', href: '#home' },
  { key: 'about', href: '#about' },
  { key: 'process', href: '#process' },
  { key: 'cars', href: '#cars' },
  { key: 'parts', href: '#parts' },
  { key: 'news', href: '#news' },
  { key: 'contact', href: '#contact' },
]

export function Footer() {
  const { t, lang } = useLanguage()
  const { openQr } = useQrModal()
  const root = lang === 'en' ? '/' : `/${lang}/`
  const g = geoLinks[lang]

  return (
    <footer className="relative z-10 overflow-hidden bg-[#0d1b2e] text-slate-300">
      {/* 底部转化引导 */}
      <div className="border-b border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 py-12 sm:px-8 md:flex-row md:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">{t.footer.ctaTitle}</h2>
            <p className="mt-2 text-sm text-slate-400">{t.footer.ctaDesc}</p>
          </div>
          <button
            type="button"
            onClick={openQr}
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-r from-blue-500 to-blue-600 px-7 py-3.5 text-sm font-bold text-white shadow-lg shadow-blue-900/40 transition-all hover:-translate-y-0.5"
          >
            {t.footer.ctaBtn}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>

      {/* 多列信息 */}
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-5">
        <div>
          <div className="flex items-center gap-3">
            <img src={brand.logo} alt="公司标识" className="h-12 w-auto max-w-[130px] object-contain" loading="lazy" decoding="async" />
          </div>
          <p className="mt-5 text-sm leading-7 text-slate-400">{t.brand.description}</p>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide text-white">{t.footer.quick}</h3>
          <ul className="mt-5 grid grid-cols-2 gap-x-3 gap-y-3">
            {navKeys.map(({ key, href }) => (
              <li key={key}>
                <a href={href} className="text-sm text-slate-400 transition-colors hover:text-blue-400">
                  {t.nav[key]}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide text-white">{t.footer.business}</h3>
          <ul className="mt-5 space-y-3">
            {carCategories.map((cat, i) => (
              <li key={cat.id}>
                <a href="#cars" className="text-sm text-slate-400 transition-colors hover:text-blue-400">
                  {t.cars.categories[i] ?? cat.name}
                </a>
              </li>
            ))}
            <li>
              <a href="#parts" className="text-sm text-slate-400 transition-colors hover:text-blue-400">{t.cars.title === '车辆展示' ? '汽车配件' : t.parts.title}</a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide text-white">{g.eyebrow}</h3>
          <ul className="mt-5 space-y-3">
            <li>
              <a href={`${root}faq/`} className="text-sm text-slate-400 transition-colors hover:text-blue-400">
                {g.faqTitle}
              </a>
            </li>
            <li>
              <a href={`${root}guide/import-car-from-china/`} className="text-sm text-slate-400 transition-colors hover:text-blue-400">
                {g.guideTitle}
              </a>
            </li>
            <li>
              <a href={`${root}blog/`} className="text-sm text-slate-400 transition-colors hover:text-blue-400">
                {t.nav.news}
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold tracking-wide text-white">{t.footer.contact}</h3>
          <ul className="mt-5 space-y-4">
            <li className="flex items-start gap-3">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span className="text-sm text-slate-400" dir="ltr">{contact.phone}</span>
            </li>
            <li className="flex items-start gap-3">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span className="text-sm text-slate-400" dir="ltr">{contact.email}</span>
            </li>
            <li className="flex items-start gap-3">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-blue-400" />
              <span className="text-sm text-slate-400">{contact.address}</span>
            </li>
          </ul>
        </div>
      </div>

      {/* 版权 */}
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-5 py-6 text-xs text-slate-500 sm:flex-row sm:px-8">
          <span>{brand.nameZh} · {t.brand.slogan}</span>
          <span>© 2026 {brand.nameZh}. {t.footer.rights}</span>
        </div>
      </div>
    </footer>
  )
}
