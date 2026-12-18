import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { useLanguage } from '@/i18n/LanguageContext'
import type { Lang } from '@/i18n/translations'
import { products, thumbOf } from '@/data/products'

const L: Record<Lang, { viewAll: string; priceNote: string }> = {
  zh: { viewAll: '查看全部配件', priceNote: '出口参考价' },
  en: { viewAll: 'View all parts', priceNote: 'Export price' },
  ru: { viewAll: 'Все запчасти', priceNote: 'Цена на экспорт' },
  ar: { viewAll: 'عرض كل القطع', priceNote: 'سعر التصدير' },
  fr: { viewAll: 'Voir toutes les pièces', priceNote: 'Prix d’export' },
  es: { viewAll: 'Ver todos los repuestos', priceNote: 'Precio de exportación' },
  pt: { viewAll: 'Ver todas as peças', priceNote: 'Preço de exportação' },
  it: { viewAll: 'Vedi tutti i ricambi', priceNote: 'Prezzo di esportazione' },
  de: { viewAll: 'Alle Ersatzteile ansehen', priceNote: 'Exportpreis' },
}

const fmt = (n: number) => '$' + n.toLocaleString('en-US')

export function Parts() {
  const { lang, t } = useLanguage()
  const l = L[lang]
  const root = lang === 'en' ? '' : `/${lang}`
  const parts = products.filter((p) => p.category === 'parts')

  return (
    <section id="parts" className="bg-white/50 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.parts.eyebrow} title={t.parts.title} desc={t.parts.desc} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {parts.map((p) => (
            <a
              key={p.id}
              href={`${root}/product/${p.id}/`}
              className="group block overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-lg"
            >
              <div className="aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={thumbOf(p.image)}
                  alt={lang === 'zh' ? p.nameZh : p.name}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900">{lang === 'zh' ? p.nameZh : p.name}</h3>
                <p className="mt-1 text-xs leading-6 text-slate-500">{lang === 'zh' ? p.taglineZh : p.taglineEn}</p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-brand-700">{fmt(p.price)}</span>
                    <span className="ml-1 text-[11px] text-slate-400">{l.priceNote}</span>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-brand-500" />
                </div>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-10 text-center">
          <a
            href={`${root}/catalog/parts/`}
            className="inline-flex items-center gap-2 rounded-lg border border-brand-700 px-7 py-3 text-sm font-bold text-brand-700 transition-colors hover:bg-brand-700 hover:text-white"
          >
            {l.viewAll} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
