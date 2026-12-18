import { Calculator, Ship, ArrowUpRight, HelpCircle, BookOpen } from 'lucide-react'
import { SectionHeading } from '@/components/SectionHeading'
import { useLanguage } from '@/i18n/LanguageContext'
import { geoLinks } from '@/data/geoLinks'
import type { Lang } from '@/i18n/translations'

// 首页工具入口文案（精简，仅本区块使用），避免改动全局 Dict 类型。
const L: Record<Lang, {
  eyebrow: string; title: string; desc: string
  calcTitle: string; calcDesc: string
  shipTitle: string; shipDesc: string
  blogTitle: string; blogDesc: string
  open: string
}> = {
  zh: {
    eyebrow: 'Free Tools', title: '实用工具与行业指南',
    desc: '用免费工具快速估算进口成本，并阅读面向各国市场的最新政策解读。',
    calcTitle: '进口关税与税费计算器', calcDesc: '按目的国、车价、排量与车龄，估算关税、增值税与报废税等落地成本。',
    shipTitle: '国际海运费查询', shipDesc: '选择目的区域与港口，查看从中国出发的大致海运费与运输时长。',
    blogTitle: '行业政策文章', blogDesc: '9 种语言的汽车进口政策与市场解读，含俄罗斯报废税、中东认证等专题。',
    open: '立即使用',
  },
  en: {
    eyebrow: 'Free Tools', title: 'Useful Tools & Industry Guides',
    desc: 'Estimate your import costs with free tools and read the latest policy guides for key markets.',
    calcTitle: 'Import Duty & Tax Calculator', calcDesc: 'Estimate duty, VAT and recycling fees by destination, value, engine size and age.',
    shipTitle: 'Sea Freight Estimator', shipDesc: 'Pick a region and port to see approximate ocean freight and transit time from China.',
    blogTitle: 'Industry Policy Articles', blogDesc: 'Car import policy and market guides in 9 languages, covering Russia recycling fees, GCC certification and more.',
    open: 'Open tool',
  },
  ru: {
    eyebrow: 'Бесплатные инструменты', title: 'Полезные инструменты и статьи',
    desc: 'Оцените стоимость ввоза с помощью бесплатных инструментов и читайте актуальные обзоры политик рынков.',
    calcTitle: 'Калькулятор пошлин и налогов', calcDesc: 'Рассчитайте пошлину, НДС и утильсбор по стране, стоимости, объёму и возрасту авто.',
    shipTitle: 'Калькулятор морской доставки', shipDesc: 'Выберите регион и порт, чтобы увидеть примерный фрахт и срок из Китая.',
    blogTitle: 'Статьи о политике рынка', blogDesc: 'Обзоры политики импорта автомобилей на 9 языках: утильсбор в России, сертификация GCC и др.',
    open: 'Открыть',
  },
  ar: {
    eyebrow: 'أدوات مجانية', title: 'أدوات مفيدة وأدلة الصناعة',
    desc: 'قدّر تكاليف الاستيراد بأدوات مجانية واقرأ أحدث أدلة السياسات للأسواق الرئيسية.',
    calcTitle: 'حاسبة الرسوم والضرائب', calcDesc: 'احسب الرسوم والضريبة ورسوم إعادة التدوير حسب البلد والقيمة والسعة والعمر.',
    shipTitle: 'حاسبة الشحن البحري', shipDesc: 'اختر المنطقة والميناء لمشاهدة الشحن التقريبي ومدة الوصول من الصين.',
    blogTitle: 'مقالات سياسات الصناعة', blogDesc: 'أدلة استيراد السيارات بـ9 لغات، تشمل رسوم روسيا وشهادات الخليج وغيرها.',
    open: 'افتح الأداة',
  },
  fr: {
    eyebrow: 'Outils gratuits', title: 'Outils utiles et guides sectoriels',
    desc: 'Estimez vos coûts d’import avec des outils gratuits et lisez les derniers guides des marchés clés.',
    calcTitle: 'Calculateur de droits et taxes', calcDesc: 'Estimez droits, TVA et taxe de recyclage selon le pays, la valeur, la cylindrée et l’âge.',
    shipTitle: 'Estimateur de fret maritime', shipDesc: 'Choisissez une région et un port pour voir le fret approximatif depuis la Chine.',
    blogTitle: 'Articles sur les politiques', blogDesc: 'Guides d’import automobile en 9 langues : taxe russe, certification GCC et plus.',
    open: 'Ouvrir',
  },
  es: {
    eyebrow: 'Herramientas gratuitas', title: 'Herramientas útiles y guías del sector',
    desc: 'Estime sus costes de importación con herramientas gratuitas y lea las guías de políticas de los mercados clave.',
    calcTitle: 'Calculadora de aranceles e impuestos', calcDesc: 'Estime aranceles, IVA y tasa de reciclaje según país, valor, cilindrada y antigüedad.',
    shipTitle: 'Calculadora de flete marítimo', shipDesc: 'Elija región y puerto para ver el flete aproximado desde China.',
    blogTitle: 'Artículos de políticas', blogDesc: 'Guías de importación de automóviles en 9 idiomas: tasa rusa, certificación GCC y más.',
    open: 'Abrir',
  },
  pt: {
    eyebrow: 'Ferramentas gratuitas', title: 'Ferramentas úteis e guias do setor',
    desc: 'Estime seus custos de importação com ferramentas gratuitas e leia guias dos principais mercados.',
    calcTitle: 'Calculadora de impostos', calcDesc: 'Estime impostos, IVA e taxa de reciclagem por país, valor, cilindrada e idade.',
    shipTitle: 'Calculadora de frete marítimo', shipDesc: 'Escolha região e porto para ver o frete aproximado da China.',
    blogTitle: 'Artigos de políticas', blogDesc: 'Guias de importação de automóveis em 9 idiomas: taxa russa, certificação GCC e mais.',
    open: 'Abrir',
  },
  it: {
    eyebrow: 'Strumenti gratuiti', title: 'Strumenti utili e guide di settore',
    desc: 'Stima i costi di importazione con strumenti gratuiti e leggi le guide sui mercati principali.',
    calcTitle: 'Calcolatore di dazi e tasse', calcDesc: 'Stima dazi, IVA e tassa di riciclaggio per paese, valore, cilindrata e età.',
    shipTitle: 'Calcolatore del nolo marittimo', shipDesc: 'Scegli regione e porto per vedere il nolo approssimativo dalla Cina.',
    blogTitle: 'Articoli sulle politiche', blogDesc: 'Guide all’import di auto in 9 lingue: tassa russa, certificazione GCC e altro.',
    open: 'Apri',
  },
  de: {
    eyebrow: 'Kostenlose Tools', title: 'Nützliche Tools & Branchenleitfäden',
    desc: 'Schätzen Sie Ihre Importkosten mit kostenlosen Tools und lesen Sie aktuelle Leitfäden für Schlüsselmärkte.',
    calcTitle: 'Zoll- und Steuerrechner', calcDesc: 'Schätzen Sie Zoll, MwSt. und Recyclinggebühr nach Land, Wert, Hubraum und Alter.',
    shipTitle: 'Sefracht-Rechner', shipDesc: 'Wählen Sie Region und Hafen für die ungefähre Seefracht aus China.',
    blogTitle: 'Artikel zu Branchenrichtlinien', blogDesc: 'Auto-Importleitfäden in 9 Sprachen: russische Gebühr, GCC-Zertifizierung und mehr.',
    open: 'Öffnen',
  },
}

export function ToolsTeaser() {
  const { lang } = useLanguage()
  const t = L[lang]
  // 站点部署在域名根路径，使用绝对路径，避免从 /ru/ 等子目录相对解析出错。
  const root = lang === 'en' ? '/' : `/${lang}/`
  const href = (sub: string) => `${root}${sub}`

  const g = geoLinks[lang]
  const cards = [
    { icon: Calculator, title: t.calcTitle, desc: t.calcDesc, to: href('tools/duty-calculator/') },
    { icon: Ship, title: t.shipTitle, desc: t.shipDesc, to: href('tools/shipping/') },
    { icon: BookOpen, title: g.guideTitle, desc: g.guideDesc, to: href('guide/import-car-from-china/') },
    { icon: HelpCircle, title: g.faqTitle, desc: g.faqDesc, to: href('faq/') },
  ]

  return (
    <section id="tools" className="border-t border-slate-200 bg-white py-28 sm:py-36">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading eyebrow={t.eyebrow} title={t.title} desc={t.desc} />
        <div className="mt-14 grid gap-7 md:grid-cols-2 lg:grid-cols-4">
          {cards.map(({ icon: Icon, title, desc, to }) => (
            <a key={to} href={to} className="group flex flex-col rounded-xl border border-slate-200 bg-gradient-to-b from-white to-slate-50 p-7 transition-all hover:-translate-y-1 hover:border-brand-500/60 hover:shadow-lg">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-brand-500/10 text-brand-600">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900 group-hover:text-brand-600">{title}</h3>
              <p className="mt-3 flex-1 text-sm leading-7 text-slate-500">{desc}</p>
              <span className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-brand-500">
                {t.open} <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
