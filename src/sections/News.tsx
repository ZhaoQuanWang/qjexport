import { ArrowRight, CalendarDays } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { useLanguage } from '@/i18n/LanguageContext'

// 每条新闻直接链接到对应的行业文章页（9 语言各自独立页面）。
// 标题/摘要复用全局 t.news.items 的翻译，避免出现重复内容模块。
const ARTICLE_SLUGS = [
  'ev-export-trends-2026',
  'middle-east-car-import-guide',
  'china-used-car-export-policy',
]

// 图片使用根绝对路径：站点部署在域名根，语言子页 (/ru/ 等) 若用相对路径会 404。
const NEWS_IMAGES = [
  '/images/news/news-01.webp',
  '/images/news/news-02.webp',
  '/images/news/news-03.webp',
]

// 日期本地化不必逐语言翻译，保持 ISO 格式即可。
const DATES = ['2026-11-18', '2026-11-10', '2026-11-02']

export function News() {
  const { t, lang } = useLanguage()
  const root = lang === 'en' ? '/' : `/${lang}/`

  return (
    <section id="news" className="border-t border-slate-200 bg-white/60 py-28 sm:py-40">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.news.eyebrow} title={t.news.title} desc={t.news.desc} />

        <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
          {ARTICLE_SLUGS.map((slug, i) => (
            <a
              key={slug}
              href={`${root}blog/${slug}/`}
              className="group flex flex-col overflow-hidden rounded-lg border border-slate-200 bg-white transition-all hover:-translate-y-1 hover:border-brand-500/50"
            >
              <div className="aspect-[16/10] overflow-hidden bg-slate-100">
                <img
                  src={NEWS_IMAGES[i]}
                  alt=""
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="flex items-center gap-2 text-xs text-brand-500">
                  <CalendarDays className="h-3.5 w-3.5" />
                  {DATES[i]}
                </div>
                <h3 className="mt-4 text-base font-bold leading-7 text-slate-900 transition-colors group-hover:text-brand-600">
                  {t.news.items[i]?.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">
                  {t.news.items[i]?.summary}
                </p>
                <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-brand-500">
                  {t.news.read} <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
