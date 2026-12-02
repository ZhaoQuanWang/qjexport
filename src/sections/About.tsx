import { SectionHeading } from '@/components/SectionHeading'
import { about } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'

export function About() {
  const { t } = useLanguage()
  const stats = [
    { value: '50+', label: t.about.s1 },
    { value: '3000+', label: t.about.s2 },
    { value: t.about.exp, label: t.about.s3 },
    { value: '24h', label: t.about.s4 },
  ]

  return (
    <section id="about" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2">
          {/* 图片区：占位图后期同名替换 */}
          <div className="relative pr-6 pb-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="mt-10 aspect-[4/5] overflow-hidden rounded-xl border border-white bg-white shadow-xl shadow-blue-900/10">
                <img src={about.images[0]} alt="公司展厅" className="h-full w-full object-cover" loading="lazy" />
              </div>
              <div className="aspect-[4/5] overflow-hidden rounded-xl border border-white bg-white shadow-xl shadow-blue-900/10">
                <img src={about.images[1]} alt="车辆检测中心" className="h-full w-full object-cover" loading="lazy" />
              </div>
            </div>
            <div className="about-frame-tl absolute -left-1 top-4 h-20 w-20 rounded-tl-xl border-l-2 border-t-2 border-blue-400/60" aria-hidden="true" />
            <div className="about-frame-br absolute bottom-0 right-0 h-20 w-20 rounded-br-xl border-b-2 border-r-2 border-blue-400/60" aria-hidden="true" />
            <div className="absolute -bottom-2 left-6 flex items-center gap-3 rounded-xl border border-blue-100 bg-white/95 px-5 py-3.5 shadow-lg shadow-blue-900/10 backdrop-blur">
              <span className="text-2xl font-black leading-none text-blue-600">{t.about.exp}</span>
              <span className="text-xs leading-tight text-slate-500">{t.about.expLabel}</span>
            </div>
          </div>

          <div>
            <SectionHeading eyebrow={t.about.eyebrow} title={t.about.title} align="left" />
            <div className="mt-7 space-y-5">
              <p className="text-[15px] leading-8 text-slate-600">{t.about.p1}</p>
              <p className="text-[15px] leading-8 text-slate-600">{t.about.p2}</p>
            </div>
            <div className="mt-10 grid grid-cols-2 gap-6 sm:grid-cols-4">
              {stats.map((s) => (
                <div key={s.label}>
                  <div className="text-2xl font-bold text-blue-600 sm:text-3xl">{s.value}</div>
                  <div className="mt-1 text-xs text-slate-500">{s.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
