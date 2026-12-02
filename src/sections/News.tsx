import { ArrowRight, CalendarDays } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { news } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'

export function News() {
  const { t } = useLanguage()

  return (
    <section id="news" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.news.eyebrow} title={t.news.title} desc={t.news.desc} />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {news.map((item, i) => (
            <article key={i} className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-blue-500/50">
              <div className="aspect-[16/10] overflow-hidden">
                <img src={item.image} alt="" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" loading="lazy" />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-blue-500">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {item.date}
                </div>
                <h3 className="mt-4 text-base font-bold leading-7 text-slate-900 transition-colors group-hover:text-blue-600">{t.news.items[i]?.title ?? item.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{t.news.items[i]?.summary ?? item.summary}</p>
                <a href="#contact" className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-blue-500 hover:text-blue-600">
                  {t.news.read} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
