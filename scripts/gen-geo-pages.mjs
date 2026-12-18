/**
 * Generate static, crawler-visible GEO pages for every language:
 *   /faq/                         buyer-intent Q&A  (FAQPage schema)
 *   /guide/import-car-from-china/ six-step HowTo    (HowTo + FAQPage schema)
 *
 * These pages are pure HTML (no React) so Google / Bing / Yandex / Baidu and
 * AI crawlers (GPTBot, PerplexityBot, ClaudeBot...) can read the answers
 * without executing JavaScript. FAQPage and HowTo JSON-LD make the answers
 * eligible for AI Overviews and direct citation.
 */
import fs from 'node:fs'
import path from 'node:path'
import { brand } from './seo-brand.mjs'
import { faq, guide, geoUi } from './geo-content.mjs'

const dist = path.resolve('dist')
const codes = Object.keys(geoUi)
const D = brand.domain
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
const lp = (code) => (code === 'en' ? '' : `/${code}`)
const DIR = (code) => (code === 'ar' ? 'rtl' : 'ltr')
const LOCALE = { en: 'en_US', zh: 'zh_CN', ru: 'ru_RU', ar: 'ar_SA', fr: 'fr_FR', es: 'es_ES', pt: 'pt_BR', it: 'it_IT', de: 'de_DE' }
const codeUrl = (code, sub) => `${D}${lp(code)}/${sub.replace(/\/$/, '')}/`

const faqPath = 'faq'
const guidePath = 'guide/import-car-from-china'

const css = `
:root{--navy:#162f3e;--navy2:#0f222d;--gold:#c8a24a;--gold2:#e0c075;--ink:#1c2b36;--mut:#5b6b78;--line:#dbe3e8;--bg:#f6f8f9;--card:#fff}
*{box-sizing:border-box}body{margin:0;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,"Noto Sans",Arial,sans-serif;color:var(--ink);background:var(--bg);line-height:1.75}
a{color:var(--navy);text-decoration:none}a:hover{color:var(--gold)}
.container{max-width:940px;margin:0 auto;padding:0 20px}
.topbar{background:var(--navy);color:#fff;padding:14px 0}.topbar .container{display:flex;align-items:center;justify-content:space-between;gap:16px;flex-wrap:wrap}
.brand{font-weight:800;font-size:16px;letter-spacing:.4px}.brand span{color:var(--gold2)}
.crumb{font-size:12px;color:#c9d6de}.crumb a{color:#c9d6de;text-decoration:underline;margin:0 6px}
header.hero{background:linear-gradient(135deg,var(--navy),var(--navy2));color:#fff;padding:54px 0 46px}
header.hero h1{font-size:30px;line-height:1.32;margin:0 0 12px}header.hero p{color:#c9d6de;margin:0;font-size:15px;max-width:760px}
main{padding:36px 0 60px}
.card{background:var(--card);border:1px solid var(--line);border-radius:14px;padding:26px;margin-bottom:22px;box-shadow:0 4px 18px rgba(22,47,62,.05)}
h2{font-size:20px;margin:0 0 16px;color:var(--navy);border-left:4px solid var(--gold);padding-left:12px}
.qa{border-bottom:1px solid var(--line);padding:20px 0}.qa:first-of-type{padding-top:0}.qa:last-child{border:none;padding-bottom:0}
.qa h3{font-size:17px;line-height:1.5;margin:0 0 8px;color:var(--navy)}
.qa h3::before{content:'Q';display:inline-block;background:var(--navy);color:#fff;font-size:11px;font-weight:800;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;margin-right:10px;vertical-align:2px}
.qa p{margin:0;font-size:15px;color:#33434f}
.qa p::before{content:'A';display:inline-block;background:var(--gold);color:#1c2b36;font-size:11px;font-weight:800;width:20px;height:20px;line-height:20px;text-align:center;border-radius:50%;margin-right:10px;vertical-align:2px}
.step{display:flex;gap:16px;padding:18px 0;border-bottom:1px dashed var(--line)}.step:last-child{border:none}
.num{flex:0 0 34px;height:34px;border-radius:50%;background:var(--navy);color:#fff;display:flex;align-items:center;justify-content:center;font-weight:800;font-size:15px}
.step h3{margin:0 0 6px;font-size:17px;color:var(--navy)}.step p{margin:0;font-size:14px;color:#33434f}
.spec{display:flex;justify-content:space-between;gap:12px;padding:10px 0;border-bottom:1px dashed var(--line);font-size:14px}.spec:last-child{border:none}.spec b{color:var(--navy);text-align:right}
.pill{display:inline-block;background:#eef3f5;color:var(--navy);font-size:12px;padding:5px 12px;border-radius:20px;margin:3px 5px 3px 0}
.links a,.btn{display:inline-block;margin:8px 8px 0 0;padding:10px 16px;border:1px solid var(--line);border-radius:8px;font-size:13px;font-weight:600;background:#fff}
.btn{background:var(--gold);border-color:var(--gold);color:#1c2b36}
.notice{font-size:12px;color:var(--mut);margin-top:14px}
.disclaimer{background:#fff8e8;border:1px solid var(--gold2);border-radius:10px;padding:14px 16px;font-size:12px;color:#6b5720;margin-top:18px}
.updated{font-size:12px;color:var(--mut);margin-top:16px}
footer{background:var(--navy2);color:#9fb2bd;padding:26px 0;font-size:12px;text-align:center}footer a{color:#c9d6de;text-decoration:underline}
@media(max-width:640px){header.hero h1{font-size:24px}}
`

function shell({ code, title, desc, canonical, sub, body, schema }) {
  return `<!doctype html>
<html lang="${code}" dir="${DIR(code)}">
<head>
<meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large">
<meta name="yandex-verification" content="${brand.yandexCode}">
<title>${esc(title)}</title>
<meta name="description" content="${esc(desc)}">
<meta name="keywords" content="car import from China, China car exporter, vehicle export guide, ${esc(brand.shortEn)}">
<link rel="canonical" href="${esc(canonical)}">
${codes.map((c) => `    <link rel="alternate" hreflang="${c}" href="${esc(codeUrl(c, sub))}" />`).join('\n')}
    <link rel="alternate" hreflang="x-default" href="${esc(D)}/${sub}/" />
<meta property="og:type" content="article"><meta property="og:site_name" content="${esc(brand.nameEn)}">
<meta property="og:url" content="${esc(canonical)}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}">
<link rel="icon" href="/images/brand/logo-mark.webp">
<style>${css}</style>
<script type="application/ld+json">
${schema}
</script>
</head>
<body>
<div class="topbar"><div class="container">
<a class="brand" href="${D}${lp(code)}/">${esc(brand.shortEn)} <span>· ${esc(geoUi[code][sub.startsWith('faq') ? 'faqLabel' : 'guideLabel'])}</span></a>
<div class="crumb"><a href="${D}${lp(code)}/">${esc(geoUi[code].allFaq)}</a></div>
</div></div>
${body}
<footer><div class="container">© 2026 ${esc(brand.nameEn)} · ${esc(brand.cityEn)}, China · ${esc(brand.phone)} · <a href="mailto:${esc(brand.email)}">${esc(brand.email)}</a></div></footer>
</body>
</html>`
}

function writePage(relPath, html) {
  const full = path.join(dist, relPath)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, html, 'utf8')
}

function orgNode(code) {
  return {
    '@type': 'Organization', '@id': `${D}${lp(code)}/#organization`,
    name: brand.nameEn, alternateName: brand.nameZh, url: `${D}${lp(code)}/`,
    logo: brand.logo, telephone: brand.phone, email: brand.email,
  }
}

function breadcrumb(code, sub, label) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${D}${lp(code)}/` },
      { '@type': 'ListItem', position: 2, name: label, item: codeUrl(code, sub) },
    ],
  }
}

let count = 0

for (const code of codes) {
  const u = geoUi[code]
  const dir = code === 'en' ? '' : `${code}/`
  const items = faq[code]
  const gRaw = guide[code]
  const g = Array.isArray(gRaw) ? gRaw[0] : gRaw

  // ---------- FAQ page ----------
  const faqSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(code),
      breadcrumb(code, faqPath, u.faqLabel),
      {
        '@type': 'FAQPage', '@id': `${codeUrl(code, faqPath)}#faq`,
        url: codeUrl(code, faqPath), name: u.faqTitle, description: u.faqIntro,
        inLanguage: code, isPartOf: { '@id': `${D}${lp(code)}/#website` },
        publisher: { '@id': `${D}${lp(code)}/#organization` },
        mainEntity: items.map((it) => ({
          '@type': 'Question', name: it.q,
          acceptedAnswer: { '@type': 'Answer', text: it.a },
        })),
      },
    ],
  }, null, 2)

  const faqBody = `<header class="hero"><div class="container">
<h1>${esc(u.faqTitle)} — ${esc(brand.shortEn)}</h1><p>${esc(u.faqIntro)}</p>
</div></header>
<main><div class="container">
<div class="card">
${items.map((it) => `<div class="qa"><h3>${esc(it.q)}</h3><p>${esc(it.a)}</p></div>`).join('')}
<p class="updated">${esc(u.updated)} · ${esc(brand.nameEn)}</p>
</div>
<div class="card"><h2>${esc(u.related)}</h2>
<a class="btn" href="${D}${lp(code)}/${guidePath}/">${esc(u.guideLabel)} →</a>
<a class="btn" href="${D}${lp(code)}/tools/duty-calculator/">${esc(u.ask)} →</a>
<a class="btn" href="${D}${lp(code)}/catalog/">${esc(u.allFaq)} →</a>
</div>
<div class="disclaimer">${esc(u.ask)}: ${esc(brand.phone)} (WhatsApp) · ${esc(brand.email)}</div>
</div></main>`

  writePage(`${dir}${faqPath}/index.html`, shell({
    code, sub: faqPath, title: `${u.faqTitle} | ${brand.shortEn}`, desc: u.faqIntro,
    canonical: codeUrl(code, faqPath), body: faqBody, schema: faqSchema,
  }))
  count++

  // ---------- HowTo import guide ----------
  const guideSchema = JSON.stringify({
    '@context': 'https://schema.org',
    '@graph': [
      orgNode(code),
      breadcrumb(code, guidePath, u.guideLabel),
      {
        '@type': 'HowTo', '@id': `${codeUrl(code, guidePath)}#howto`,
        name: g.title, description: g.desc, url: codeUrl(code, guidePath),
        inLanguage: code, image: brand.ogImage,
        publisher: { '@id': `${D}${lp(code)}/#organization` },
        step: g.steps.map((s, i) => ({
          '@type': 'HowToStep', position: i + 1, name: s.name, text: s.text,
        })),
      },
      {
        '@type': 'FAQPage', '@id': `${codeUrl(code, guidePath)}#faq`,
        url: codeUrl(code, guidePath), name: g.faqTitle, inLanguage: code,
        mainEntity: g.faqs.map((f) => ({
          '@type': 'Question', name: f.q,
          acceptedAnswer: { '@type': 'Answer', text: f.a },
        })),
      },
    ],
  }, null, 2)

  const guideBody = `<header class="hero"><div class="container">
<h1>${esc(g.title)}</h1><p>${esc(g.desc)}</p>
</div></header>
<main><div class="container">
<div class="card"><p style="font-size:15px;color:#33434f;margin:0">${esc(g.intro)}</p></div>
<div class="card"><h2>${esc(g.stepsTitle)}</h2>
${g.steps.map((s, i) => `<div class="step"><span class="num">${i + 1}</span><div><h3>${esc(s.name)}</h3><p>${esc(s.text)}</p></div></div>`).join('')}
</div>
<div class="card"><h2>${esc(g.factsTitle)}</h2>
${g.facts.map(([k, v]) => `<div class="spec"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}
</div>
<div class="card"><h2>${esc(g.faqTitle)}</h2>
${g.faqs.map((f) => `<div class="qa"><h3>${esc(f.q)}</h3><p>${esc(f.a)}</p></div>`).join('')}
</div>
<div class="card"><h2>${esc(u.related)}</h2>
<a class="btn" href="${D}${lp(code)}/${faqPath}/">${esc(u.allFaq)} →</a>
<a class="btn" href="${D}${lp(code)}/tools/duty-calculator/">${esc(u.guideLabel)} →</a>
<a class="btn" href="${D}${lp(code)}/#contact">${esc(u.ask)} →</a>
</div>
<div class="disclaimer">Figures are indicative estimates compiled from public sources (checked 2026-12), for planning only — not a quotation. Duties, freight and lead time are confirmed by destination customs and carriers at shipment.</div>
</div></main>`

  writePage(`${dir}${guidePath}/index.html`, shell({
    code, sub: guidePath, title: `${g.title} | ${brand.shortEn}`, desc: g.desc,
    canonical: codeUrl(code, guidePath), body: guideBody, schema: guideSchema,
  }))
  count++
}

// ---------- update sitemap (preserve every URL generated by earlier scripts) ----------
const smPath = path.join(dist, 'sitemap.xml')
let existing = fs.existsSync(smPath) ? fs.readFileSync(smPath, 'utf8') : ''
const previous = [...existing.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1])
  .filter((url) => !new RegExp(`/${faqPath}/|/${guidePath}/`).test(url))
const all = [...new Set(previous)]
for (const code of codes) {
  all.push(codeUrl(code, faqPath), codeUrl(code, guidePath))
}
const today = new Date().toISOString().slice(0, 10)
const entries = all.map((url) => `  <url>\n    <loc>${esc(url)}</loc>\n    <lastmod>${today}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${/\/faq\/|\/guide\//.test(url) ? '0.8' : '0.7'}</priority>\n  </url>`).join('\n')
fs.writeFileSync(smPath, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`, 'utf8')

console.log(`Generated ${count} FAQ + HowTo GEO pages across ${codes.length} languages; sitemap now has ${all.length} URLs.`)
