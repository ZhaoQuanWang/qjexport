import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { carCategories } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'

export function Cars() {
  const { t } = useLanguage()
  const [active, setActive] = useState(carCategories[0].id)
  const current = carCategories.find((c) => c.id === active) ?? carCategories[0]
  const activeIndex = carCategories.findIndex((c) => c.id === active)
  const models = t.cars.models[active] ?? []

  return (
    <section id="cars" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow={t.cars.eyebrow}
          title={t.cars.title}
          desc={t.cars.desc}
        />

        {/* 分类标签 */}
        <div className="mt-12 flex flex-wrap justify-center gap-3" role="tablist" aria-label="车辆分类">
          {carCategories.map((cat, i) => (
            <button
              key={cat.id}
              type="button"
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`whitespace-nowrap rounded-lg border px-6 py-2.5 text-sm font-medium transition-all ${
                active === cat.id
                  ? 'border-blue-500 bg-blue-600 text-white shadow-lg shadow-blue-900/30'
                  : 'border-slate-300 text-slate-500 hover:border-blue-600/50 hover:text-blue-600'
              }`}
            >
              {t.cars.categories[i] ?? cat.name}
            </button>
          ))}
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">{t.cars.catDesc[activeIndex] ?? current.desc}</p>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {current.images.map((src, i) => (
            <a
              key={src}
              href="#contact"
              className="group block overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-blue-500/50"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-slate-100">
                <img
                  src={src}
                  alt={models[i] ?? `${current.name} ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent opacity-40 transition-opacity md:opacity-0 md:group-hover:opacity-100" />
                <span className="absolute bottom-3 left-3 rounded-lg bg-blue-600 px-3 py-1 text-xs font-bold text-white md:translate-y-2 md:opacity-0 md:transition-all md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  {t.cars.view}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2 p-4">
                <div>
                  <h3 className="font-semibold text-slate-900">{models[i] ?? `${current.name} ${i + 1}`}</h3>
                  <p className="mt-1 text-xs text-slate-500">{t.cars.price}</p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-blue-500" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
