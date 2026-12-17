import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { useLanguage } from '@/i18n/LanguageContext'
import type { Lang } from '@/i18n/translations'
import { products, categoryMeta, type Category } from '@/data/products'

// 板块文案（精简，仅本区块使用）
const L: Record<Lang, { viewAll: string; hot: string; quote: string; priceNote: string }> = {
  zh: { viewAll: '查看全部车型与报价', hot: '热销', quote: '获取报价', priceNote: '出口参考价' },
  en: { viewAll: 'View all vehicles & prices', hot: 'Bestseller', quote: 'Get a quote', priceNote: 'Export price' },
  ru: { viewAll: 'Все автомобили и цены', hot: 'Хит продаж', quote: 'Запросить цену', priceNote: 'Цена на экспорт' },
  ar: { viewAll: 'عرض كل المركبات والأسعار', hot: 'الأكثر مبيعاً', quote: 'اطلب عرض سعر', priceNote: 'سعر التصدير' },
  fr: { viewAll: 'Voir tous les véhicules', hot: 'Meilleure vente', quote: 'Demander un devis', priceNote: 'Prix d’export' },
  es: { viewAll: 'Ver todos los vehículos', hot: 'Más vendido', quote: 'Solicitar cotización', priceNote: 'Precio de exportación' },
  pt: { viewAll: 'Ver todos os veículos', hot: 'Mais vendido', quote: 'Solicitar orçamento', priceNote: 'Preço de exportação' },
  it: { viewAll: 'Vedi tutti i veicoli', hot: 'Più venduto', quote: 'Richiedi preventivo', priceNote: 'Prezzo di esportazione' },
  de: { viewAll: 'Alle Fahrzeuge ansehen', hot: 'Bestseller', quote: 'Angebot anfordern', priceNote: 'Exportpreis' },
}

const cats: Category[] = ['used', 'new', 'motorcycle', 'commercial']
const fmt = (n: number) => '$' + n.toLocaleString('en-US')

export function Cars() {
  const { lang, t } = useLanguage()
  const l = L[lang]
  const root = lang === 'en' ? '' : `/${lang}`

  return (
    <section id="cars" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.cars.eyebrow} title={t.cars.title} desc={t.cars.desc} />

        {cats.map((cat) => {
          const list = products.filter((p) => p.category === cat).slice(0, 4)
          if (!list.length) return null
          const name = lang === 'zh' ? categoryMeta[cat].zh : categoryMeta[cat].en
          return (
            <div key={cat} className="mt-12 first:mt-10">
              <div className="mb-5 flex items-end justify-between gap-4">
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{name}</h3>
                <a
                  href={`${root}/catalog/${cat}/`}
                  className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-gold-600"
                >
                  {l.viewAll} <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {list.map((p) => (
                  <a
                    key={p.id}
                    href={`${root}/product/${p.id}/`}
                    className="group block overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-lg"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={p.image}
                        alt={lang === 'zh' ? p.nameZh : p.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                        decoding="async"
                      />
                      {p.hot && (
                        <span className="absolute left-3 top-3 rounded bg-gold-500 px-2 py-1 text-[11px] font-bold text-brand-950">
                          {l.hot}
                        </span>
                      )}
                    </div>
                    <div className="p-4">
                      <h4 className="line-clamp-1 font-semibold text-slate-900">{lang === 'zh' ? p.nameZh : p.name}</h4>
                      <p className="mt-1 text-xs text-slate-500">{lang === 'zh' ? p.taglineZh : p.taglineEn}</p>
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
            </div>
          )
        })}

        <div className="mt-12 text-center">
          <a
            href={`${root}/catalog/`}
            className="inline-flex items-center gap-2 rounded-lg bg-brand-700 px-8 py-3.5 text-sm font-bold text-white shadow-lg shadow-brand-900/20 transition-colors hover:bg-brand-800"
          >
            {l.viewAll} <ArrowUpRight className="h-4 w-4" />
          </a>
        </div>
      </div>
    </section>
  )
}
