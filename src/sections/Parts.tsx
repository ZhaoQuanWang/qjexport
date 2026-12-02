import { SectionHeading } from '@/components/SectionHeading'
import { parts } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'

export function Parts() {
  const { t } = useLanguage()

  return (
    <section id="parts" className="bg-white/50 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.parts.eyebrow} title={t.parts.title} desc={t.parts.desc} />

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {parts.images.map((src, i) => (
            <div key={src} className="group overflow-hidden rounded-lg border border-slate-200 bg-white transition-colors hover:border-blue-500/50">
              <div className="aspect-[4/3] overflow-hidden">
                <img src={src} alt={t.parts.items[i]?.name ?? '汽车配件'} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900">{t.parts.items[i]?.name ?? ''}</h3>
                <p className="mt-2 text-xs leading-6 text-slate-500">{t.parts.items[i]?.desc ?? ''}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
