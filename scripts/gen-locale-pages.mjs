/**
 * 构建后脚本：为每种语言生成一个独立静态入口页 dist/<lang>/index.html。
 * 页面包含：对应语言的 title/description/keywords、hreflang、canonical、
 * JSON-LD、完整静态内容快照（供不执行 JS 的搜索引擎抓取），
 * 并保留构建产物中的 JS/CSS 引用以加载 React 交互层。
 * 同时更新 dist/sitemap.xml。
 */
import fs from 'node:fs'
import path from 'node:path'
import { buildLocales } from './seo-content.mjs'
import { brand } from './seo-brand.mjs'

const dist = path.resolve('dist')
const templatePath = path.join(dist, 'index.html')
if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html not found — run vite build first')
  process.exit(1)
}
const template = fs.readFileSync(templatePath, 'utf8')

// 从构建后的 index.html 提取 JS/CSS 资源文件名，并转成根绝对路径。
// 语言页位于 /<lang>/ 子目录，若用相对路径 ./assets/ 会导致资源 404，故必须用 /assets/。
const jsFile = template.match(/(?:src)="\.\/?\/?assets\/([^"]+\.js)"/)?.[1]
  || template.match(/assets\/([^"]+\.js)"/)?.[1]
const cssFile = template.match(/(?:href)="\.\/?\/?assets\/([^"]+\.css)"/)?.[1]
  || template.match(/assets\/([^"]+\.css)"/)?.[1]
if (!jsFile) {
  console.error('Could not find built JS asset in dist/index.html')
  process.exit(1)
}
const resourceTags = [
  `<link rel="stylesheet" crossorigin href="/assets/${cssFile}">`,
  `<script type="module" crossorigin src="/assets/${jsFile}"></script>`,
].filter(Boolean).join('\n    ')

const locales = buildLocales(brand)
const codes = Object.keys(locales)

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

// 语言路径：en 用根路径 /，其余用 /<code>/
const langUrl = (code) => (code === 'en' ? `${brand.domain}/` : `${brand.domain}/${code}/`)

function hreflangTags(current) {
  const lines = codes.map((c) => `    <link rel="alternate" hreflang="${c}" href="${esc(langUrl(c))}" />`)
  lines.push(`    <link rel="alternate" hreflang="x-default" href="${esc(brand.domain)}/" />`)
  return lines.join('\n')
}

function jsonLd(d, code) {
  const url = langUrl(code)
  const obj = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${url}#organization`,
        name: brand.nameEn,
        alternateName: brand.nameZh,
        url,
        logo: brand.logo,
        description: d.description,
        address: { '@type': 'PostalAddress', addressLocality: brand.cityEn, addressCountry: 'CN' },
        contactPoint: [{
          '@type': 'ContactPoint',
          telephone: brand.phone,
          email: brand.email,
          contactType: 'sales',
          availableLanguage: ['English', 'Chinese', 'Russian', 'Arabic', 'French', 'Spanish', 'Portuguese', 'Italian', 'German'],
        }],
        sameAs: brand.sameAs,
      },
      {
        '@type': 'AutoDealer',
        '@id': `${url}#business`,
        name: brand.nameEn,
        url,
        image: brand.ogImage,
        telephone: brand.phone,
        email: brand.email,
        priceRange: '$$',
        address: { '@type': 'PostalAddress', addressLocality: brand.cityEn, addressCountry: 'CN' },
        areaServed: ['Worldwide', 'Southeast Asia', 'Middle East', 'Africa', 'Russia', 'Central Asia', 'South America'],
      },
      {
        '@type': 'WebSite',
        '@id': `${url}#website`,
        url,
        name: brand.nameEn,
        inLanguage: codes,
        publisher: { '@id': `${url}#organization` },
      },
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: d.title,
        description: d.description,
        inLanguage: code,
        isPartOf: { '@id': `${url}#website` },
        about: { '@id': `${url}#organization` },
      },
    ],
  }
  return JSON.stringify(obj, null, 2)
}

function snapshotHtml(d, code) {
  const services = d.services.map((s) => `          <li>${esc(s)}</li>`).join('\n')
  const contacts = d.contacts.map((c) => `        <p>${esc(c)}</p>`).join('\n')
  const nav = d.nav.map((n, i) => {
    const hrefs = ['/#home', '/#about', '/#process', '/#cars', '/#parts', '/#news', '/#contact']
    return `          <a href="${hrefs[i] || '/'}">${esc(n)}</a>`
  }).join(' |\n')
  // 工具与文章内链（指向该语言的独立静态子页），供搜索引擎抓取时用。
  const prefix = code === 'en' ? '' : `/${code}`
  const toolLinks = [
    `          <a href="${prefix}/tools/duty-calculator/">${esc(d.calcLink || (code === 'zh' ? '进口税费计算器' : 'Import Duty Calculator'))}</a>`,
    `          <a href="${prefix}/tools/shipping/">${esc(d.shipLink || (code === 'zh' ? '海运费查询' : 'Sea Freight Estimator'))}</a>`,
    `          <a href="${prefix}/blog/">${esc(d.blogLink || (code === 'zh' ? '行业政策文章' : 'Industry Articles'))}</a>`,
  ].join(' |\n')
  // 商品目录内链（真实车型与报价页）
  const catalogLinks = [
    `          <a href="${prefix}/catalog/">${esc(code === 'zh' ? '车辆与配件目录' : 'Vehicle Catalog')}</a>`,
    `          <a href="${prefix}/catalog/used/">${esc(code === 'zh' ? '二手车' : 'Used Cars')}</a>`,
    `          <a href="${prefix}/catalog/new/">${esc(code === 'zh' ? '新车' : 'New Cars')}</a>`,
    `          <a href="${prefix}/catalog/commercial/">${esc(code === 'zh' ? '商用车' : 'Commercial Vehicles')}</a>`,
    `          <a href="${prefix}/catalog/motorcycle/">${esc(code === 'zh' ? '摩托车' : 'Motorcycles')}</a>`,
    `          <a href="${prefix}/catalog/parts/">${esc(code === 'zh' ? '汽车配件' : 'Auto Parts')}</a>`,
  ].join(' |\n')
  return `      <div class="seo-snapshot">
        <h1>${esc(d.h1)}</h1>
        <p>${esc(d.lead)}</p>
        <p>${esc(d.detail)}</p>
        <h2>${esc(d.servicesTitle)}</h2>
        <ul>
${services}
        </ul>
        <h2>${esc(d.marketsTitle)}</h2>
        <p>${esc(d.markets)}</p>
        <h2>${esc(d.companyTitle)}</h2>
        <p>${esc(d.company)}</p>
        <h2>${esc(d.contactTitle)}</h2>
${contacts}
        <h2>${esc(d.navTitle)}</h2>
        <nav>
${nav}
        </nav>
        <h2>${esc(d.toolsTitle || (code === 'zh' ? '免费工具与指南' : 'Free Tools & Guides'))}</h2>
        <nav>
${toolLinks}
        </nav>
        <h2>${esc(code === 'zh' ? '车辆与配件' : 'Vehicles & Parts')}</h2>
        <nav>
${catalogLinks}
        </nav>
      </div>`
}

function buildPage(code) {
  const d = locales[code]
  const url = langUrl(code)
  const canonical = code === 'en' ? `${brand.domain}/` : url
  return `<!doctype html>
<html lang="${code}" dir="${d.dir}">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
    <meta name="googlebot" content="index, follow" />
    <meta name="bingbot" content="index, follow" />
    <meta name="yandexbot" content="index, follow" />
    <meta name="baiduspider" content="index, follow" />
    <meta name="yandex-verification" content="${brand.yandexCode}" />
    <title>${esc(d.title)}</title>
    <meta name="description" content="${esc(d.description)}" />
    <meta name="keywords" content="${esc(d.keywords)}" />
    <link rel="canonical" href="${esc(canonical)}" />
${hreflangTags(code)}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${esc(brand.nameEn)}" />
    <meta property="og:url" content="${esc(url)}" />
    <meta property="og:title" content="${esc(d.title)}" />
    <meta property="og:description" content="${esc(d.description)}" />
    <meta property="og:image" content="${esc(brand.ogImage)}" />
    <meta property="og:locale" content="${d.locale}" />
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="${esc(d.title)}" />
    <meta name="twitter:description" content="${esc(d.description)}" />
    <meta name="twitter:image" content="${esc(brand.ogImage)}" />
    <meta name="theme-color" content="#162f3e" />
    <link rel="preload" as="image" href="/images/hero/hero-01.webp" media="(min-width: 768px)" fetchpriority="high" />
    <!-- Visually hide the SEO static snapshot to prevent flash-of-text before React mounts; kept in DOM for crawlers. -->
    <style>.seo-snapshot{position:absolute!important;width:1px!important;height:1px!important;padding:0!important;margin:-1px!important;overflow:hidden!important;clip:rect(0 0 0 0)!important;-webkit-clip-path:inset(50%)!important;clip-path:inset(50%)!important;white-space:nowrap!important;border:0!important}</style>
<script type="application/ld+json">
${jsonLd(d, code)}
</script>
    ${resourceTags}
  </head>
  <body>
    <div id="root">
${snapshotHtml(d, code)}
    </div>
  </body>
</html>
`
}

// 生成 en 根页面与其它语言子目录页面。
fs.writeFileSync(templatePath, buildPage('en'), 'utf8')
for (const code of codes) {
  if (code === 'en') continue
  const dir = path.join(dist, code)
  fs.mkdirSync(dir, { recursive: true })
  fs.writeFileSync(path.join(dir, 'index.html'), buildPage(code), 'utf8')
}

// 更新 sitemap：每种语言一个 URL，互相 hreflang。
const urls = codes.map((c) => {
  const u = langUrl(c)
  const alts = codes.map((cc) => `    <xhtml:link rel="alternate" hreflang="${cc}" href="${esc(langUrl(cc))}" />`).join('\n')
  return `  <url>\n    <loc>${esc(u)}</loc>\n    <lastmod>${new Date().toISOString().slice(0, 10)}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${c === 'en' ? '1.0' : '0.9'}</priority>\n${alts}\n    <xhtml:link rel="alternate" hreflang="x-default" href="${esc(brand.domain)}/" />\n  </url>`
}).join('\n')
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>
`
fs.writeFileSync(path.join(dist, 'sitemap.xml'), sitemap, 'utf8')

console.log(`Generated ${codes.length} language pages + sitemap in dist/`)
