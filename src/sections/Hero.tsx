import { ArrowRight, ShieldCheck, Truck, Globe2, BadgeCheck } from 'lucide-react'
import { hero } from '@/data/site'
import { useLanguage } from '@/i18n/LanguageContext'
import { useQrModal } from '@/components/QrModal'

export function Hero() {
  const { t } = useLanguage()
  const { openQr } = useQrModal()
  const features = [
    { icon: ShieldCheck, label: t.hero.f1 },
    { icon: Truck, label: t.hero.f2 },
    { icon: Globe2, label: t.hero.f3 },
  ]

  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pt-20 lg:pt-24">
      {/* 背景大图：柔和铺底 */}
      <div
        className="absolute inset-0 bg-cover bg-center opacity-[0.10]"
        style={{ backgroundImage: `url(${hero.images[0]})` }}
        aria-hidden="true"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-white/40 via-[#f4f8fd]/70 to-[#eef4fc]" aria-hidden="true" />

      {/* 右侧几何装饰 */}
      <div
        className="pointer-events-none absolute right-[-80px] top-10 hidden h-[460px] w-[460px] border border-blue-300/30 lg:block"
        style={{ clipPath: 'polygon(100% 0, 100% 100%, 0 0)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute right-24 top-1/3 hidden h-[240px] w-[240px] border-2 border-blue-300/25 lg:block"
        style={{ clipPath: 'polygon(50% 0, 100% 100%, 0 100%)', background: 'transparent' }}
        aria-hidden="true"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-12 px-5 py-20 sm:px-8 sm:py-24 md:grid-cols-[1.05fr_0.95fr] md:gap-8 lg:gap-10">
        {/* 左侧文案 */}
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-white/80 px-4 py-1.5 text-xs font-semibold tracking-[0.06em] text-blue-700 shadow-sm backdrop-blur">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-600" />
            {t.hero.badge}
          </span>
          <h1 className="mt-7 text-4xl font-black leading-[1.18] tracking-tight text-slate-900 sm:text-5xl md:text-[2.6rem] lg:text-[3.4rem]">
            <span className="block">{t.hero.title1}</span>
            <span className="mt-1 block bg-gradient-to-r from-blue-700 via-blue-500 to-sky-500 bg-clip-text text-transparent">
              {t.hero.title2}
            </span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-slate-600">
            {t.hero.subtitle}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <a
              href="#cars"
              className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-blue-700 to-blue-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-blue-700/25 transition-all hover:-translate-y-0.5 hover:shadow-xl hover:shadow-blue-700/30"
            >
              {t.hero.browse}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </a>
            <button
              type="button"
              onClick={openQr}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white/80 px-8 py-4 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur transition-all hover:border-blue-500 hover:text-blue-700"
            >
              {t.hero.quote}
            </button>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-2 gap-3 border-t border-slate-200/80 pt-6 sm:mt-14 sm:grid-cols-3 sm:pt-7">
            {features.map((f) => (
              <div key={f.label} className="flex items-center gap-2.5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-50 text-blue-600 ring-1 ring-blue-100">
                  <f.icon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                </span>
                <span className="text-xs font-medium text-slate-600 sm:text-[13px]">{f.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 右侧主视觉卡片：平板起显示，避免平板首屏右侧大片留白 */}
        <div className="relative hidden md:block">
          <div className="relative overflow-hidden rounded-2xl border border-white bg-white p-2 shadow-2xl shadow-blue-900/10">
            <div className="overflow-hidden rounded-xl">
              <img src={hero.images[0]} alt="出口车辆展示" className="aspect-[5/4] w-full object-cover" fetchPriority="high" decoding="async" />
            </div>
          </div>
          <div className="hero-data-card absolute -bottom-5 -left-3 flex items-center gap-3 rounded-xl border border-blue-100 bg-white/95 px-4 py-3 shadow-xl shadow-blue-900/10 backdrop-blur md:-left-5 md:px-5 md:py-4 lg:-left-8">
            <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-blue-600 text-white">
              <Globe2 className="h-5 w-5" />
            </span>
            <div>
              <div className="text-xl font-black leading-none text-slate-900">{t.hero.stat}</div>
              <div className="mt-1 text-[11px] text-slate-500">{t.hero.statLabel}</div>
            </div>
          </div>
          <div className="hero-cert absolute -right-2 -top-4 flex items-center gap-2 rounded-full border border-emerald-100 bg-white/95 px-3 py-2 text-[11px] font-semibold text-slate-700 shadow-lg shadow-blue-900/10 backdrop-blur md:-right-4 md:-top-5 md:px-4 md:py-2.5 md:text-xs">
            <BadgeCheck className="h-4 w-4 text-emerald-500" />
            {t.hero.cert}
          </div>
          <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-br-2xl border-b-2 border-r-2 border-blue-400/40" aria-hidden="true" />
        </div>
      </div>
    </section>
  )
}
