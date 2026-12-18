import { useRef } from 'react'
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { useLanguage } from '@/i18n/LanguageContext'
import type { Lang } from '@/i18n/translations'
import { products, categoryMeta, thumbOf, type Category } from '@/data/products'

// 板块文案（精简，仅本区块使用）
const L: Record<Lang, { viewAll: string; hot: string; quote: string; priceNote: string; prev: string; next: string }> = {
  zh: { viewAll: '查看全部车型与报价', hot: '热销', quote: '获取报价', priceNote: '出口参考价', prev: '上一组', next: '下一组' },
  en: { viewAll: 'View all vehicles & prices', hot: 'Bestseller', quote: 'Get a quote', priceNote: 'Export price', prev: 'Previous', next: 'Next' },
  ru: { viewAll: 'Все автомобили и цены', hot: 'Хит продаж', quote: 'Запросить цену', priceNote: 'Цена на экспорт', prev: 'Назад', next: 'Вперёд' },
  ar: { viewAll: 'عرض كل المركبات والأسعار', hot: 'الأكثر مبيعاً', quote: 'اطلب عرض سعر', priceNote: 'سعر التصدير', prev: 'السابق', next: 'التالي' },
  fr: { viewAll: 'Voir tous les véhicules', hot: 'Meilleure vente', quote: 'Demander un devis', priceNote: 'Prix d’export', prev: 'Précédent', next: 'Suivant' },
  es: { viewAll: 'Ver todos los vehículos', hot: 'Más vendido', quote: 'Solicitar cotización', priceNote: 'Precio de exportación', prev: 'Anterior', next: 'Siguiente' },
  pt: { viewAll: 'Ver todos os veículos', hot: 'Mais vendido', quote: 'Solicitar orçamento', priceNote: 'Preço de exportação', prev: 'Anterior', next: 'Próximo' },
  it: { viewAll: 'Vedi tutti i veicoli', hot: 'Più venduto', quote: 'Richiedi preventivo', priceNote: 'Prezzo di esportazione', prev: 'Indietro', next: 'Avanti' },
  de: { viewAll: 'Alle Fahrzeuge ansehen', hot: 'Bestseller', quote: 'Angebot anfordern', priceNote: 'Exportpreis', prev: 'Zurück', next: 'Weiter' },
}

const cats: Category[] = ['used', 'new', 'motorcycle', 'commercial']
const fmt = (n: number) => '$' + n.toLocaleString('en-US')

export function Cars() {
  const { lang, t } = useLanguage()
  const l = L[lang]
  const root = lang === 'en' ? '' : `/${lang}`
  // 每个分类一个横向滚动容器引用，箭头按分类滚动。
  const rails = useRef<Record<string, HTMLDivElement | null>>({})

  const scroll = (cat: Category, dir: 1 | -1) => {
    const el = rails.current[cat]
    if (!el) return
    // 滚动约一屏的 80%，平滑移动
    el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: 'smooth' })
  }

  return (
    <section id="cars" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.cars.eyebrow} title={t.cars.title} desc={t.cars.desc} />

        {cats.map((cat) => {
          const list = products.filter((p) => p.category === cat)
          if (!list.length) return null
          const name = lang === 'zh' ? categoryMeta[cat].zh : categoryMeta[cat].en
          return (
            <div key={cat} className="mt-12 first:mt-10">
              <div className="mb-5 flex items-end justify-between gap-4">
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">{name}</h3>
                <div className="flex items-center gap-2">
                  <a
                    href={`${root}/catalog/${cat}/`}
                    className="inline-flex shrink-0 items-center gap-1 text-sm font-semibold text-brand-700 hover:text-gold-600"
                  >
                    {l.viewAll} <ArrowUpRight className="h-4 w-4" />
                  </a>
                  {/* 左右箭头：仅在可 hover 的设备显示；移动端靠触摸滑动 */}
                  <div className="hidden items-center gap-1.5 sm:flex">
                    <button
                      type="button"
                      onClick={() => scroll(cat, -1)}
                      aria-label={l.prev}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-700"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => scroll(cat, 1)}
                      aria-label={l.next}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:border-brand-400 hover:text-brand-700"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
              <div
                ref={(el) => { rails.current[cat] = el }}
                className="flex snap-x snap-mandatory gap-5 overflow-x-auto pb-3 [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
              >
                {list.map((p) => (
                  <a
                    key={p.id}
                    href={`${root}/product/${p.id}/`}
                    className="group block w-[78%] shrink-0 snap-start overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/50 hover:shadow-lg sm:w-[47%] lg:w-[calc(25%-1.25rem)]"
                  >
                    <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                      <img
                        src={thumbOf(p.image)}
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
                      <p className="mt-1 line-clamp-1 text-xs text-slate-500">{lang === 'zh' ? p.taglineZh : p.taglineEn}</p>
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
